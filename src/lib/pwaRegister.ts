/**
 * Single service-worker register, imported from main.tsx before React renders so
 * `onNeedRefresh` is never missed on installed apps. New builds apply themselves:
 * the waiting worker is claimed and the page reloads, with a hard refresh fallback.
 */
type PwaListener = () => void;

const listeners = new Set<PwaListener>();
let needRefresh = false;
let reloading = false;
let applying = false;
let applyUpdate: ((reloadPage?: boolean) => Promise<void>) | null = null;
let registration: ServiceWorkerRegistration | null = null;

const UPDATE_POLL_MS = 60_000;
/** Cache / worker cleanup can stall on a sticky shell; reload anyway after this. */
const HARD_REFRESH_TIMEOUT_MS = 1500;
/** If claiming the new worker has not reloaded the page by now, force it. */
const APPLY_UPDATE_TIMEOUT_MS = 4000;
const CHUNK_RELOAD_KEY = "alkahaf:chunk-reload-at";
const CHUNK_RELOAD_WINDOW_MS = 30_000;
const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|ChunkLoadError|Unable to preload CSS/i;

export function onPwaNeedRefresh(fn: PwaListener): () => void {
  listeners.add(fn);
  if (needRefresh) fn();
  return () => {
    listeners.delete(fn);
  };
}

function notifyNeedRefresh() {
  needRefresh = true;
  listeners.forEach((fn) => fn());
}

function reloadOnce() {
  if (reloading) return;
  reloading = true;
  window.location.reload();
}

async function forceHardRefresh() {
  reloading = true;
  notifyNeedRefresh();
  const cleanup = (async () => {
    try {
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((reg) => reg.unregister()));
    } catch {
      /* reload anyway */
    }
  })();
  await Promise.race([
    cleanup,
    new Promise((resolve) => window.setTimeout(resolve, HARD_REFRESH_TIMEOUT_MS)),
  ]);
  window.location.reload();
}

function applyUpdateOrForce() {
  if (applying) return;
  applying = true;
  if (!applyUpdate) {
    void forceHardRefresh();
    return;
  }
  window.setTimeout(() => void forceHardRefresh(), APPLY_UPDATE_TIMEOUT_MS);
  void applyUpdate(true).catch(() => forceHardRefresh());
}

function applyNewShellSoon() {
  notifyNeedRefresh();
  window.setTimeout(applyUpdateOrForce, 400);
}

function checkForUpdates() {
  if (document.visibilityState === "hidden") return;
  void registration?.update().catch(() => {
    /* offline */
  });
}

export const isChunkLoadError = (error: unknown): boolean =>
  CHUNK_ERROR_RE.test(error instanceof Error ? `${error.name} ${error.message}` : String(error));

/**
 * A deploy replaced the hashed chunks this tab still points at, so reload once for
 * the new shell. Returns false when a reload already ran recently to avoid loops.
 */
export function recoverFromChunkError(): boolean {
  try {
    const last = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0);
    if (Date.now() - last < CHUNK_RELOAD_WINDOW_MS) return false;
    sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
  } catch {
    /* private mode: still try one reload */
  }
  reloadOnce();
  return true;
}

window.addEventListener("vite:preloadError", (event) => {
  if (recoverFromChunkError()) event.preventDefault();
});

if ("serviceWorker" in navigator) {
  /** Older caches stored Backblaze posters without the CORS header those image requests need. */
  void caches?.delete("images").catch(() => {});
  void caches?.delete("images-cors").catch(() => {});

  void import("virtual:pwa-register").then(({ registerSW }) => {
    applyUpdate = registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, reg) {
        registration = reg ?? null;
        checkForUpdates();
      },
      onNeedRefresh: applyNewShellSoon,
    });
  });

  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return;
    notifyNeedRefresh();
    reloadOnce();
  });

  document.addEventListener("visibilitychange", checkForUpdates);
  window.addEventListener("online", checkForUpdates);
  window.setInterval(checkForUpdates, UPDATE_POLL_MS);
}
