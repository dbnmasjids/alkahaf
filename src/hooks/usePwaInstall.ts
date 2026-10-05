import { useCallback, useEffect, useState } from "react";

const OPT_OUT_KEY = "alkahaf:pwa-install-optout:v1";
/** "Remind me later": hide the button until the next scheduled reminder. */
const SNOOZED_KEY = "alkahaf:pwa-install-snoozed:v1";
const VISITS_KEY = "alkahaf:pwa-install-visits:v1";
const LAST_REMIND_VISIT_KEY = "alkahaf:pwa-install-last-remind-visit:v1";
const SESSION_COUNTED_KEY = "alkahaf:pwa-install-visit-counted";

const PWA_REMIND_EVERY_VISITS = 5;
/** "Don't remind me again" checkbox from this visit onward. */
const PWA_OPT_OUT_AFTER_VISITS = 10;
/** Visits that show the "Remind me after 5 visits" checkbox. */
const REMIND_CHECKBOX_VISITS = new Set([1, 5]);

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const readInt = (key: string) => {
  try {
    const n = Number.parseInt(localStorage.getItem(key) ?? "", 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  } catch {
    return 0;
  }
};

const writeInt = (key: string, value: number) => {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    /* ignore quota */
  }
};

const readFlag = (key: string) => {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};

const writeFlag = (key: string, on: boolean) => {
  try {
    if (on) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
};

export type CardChoice = "keep" | "snooze" | "optOut";

const isStandaloneDisplay = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  Boolean((navigator as Navigator & { standalone?: boolean }).standalone);

const isIosDevice = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/**
 * PWA install state for the floating button + tip card.
 * The card auto-opens on visits 1 and 5, then every 5 visits until the user opts out.
 */
export const usePwaInstall = () => {
  const [installed, setInstalled] = useState(isStandaloneDisplay);
  const [optedOut, setOptedOut] = useState(() => readFlag(OPT_OUT_KEY));
  const [snoozed, setSnoozed] = useState(() => readFlag(SNOOZED_KEY));
  const [visits, setVisits] = useState(() => readInt(VISITS_KEY));
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [autoOpenCard, setAutoOpenCard] = useState(false);
  const [ios] = useState(isIosDevice);

  useEffect(() => {
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setAutoOpenCard(false);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  /** Count one visit per browser tab session. */
  useEffect(() => {
    if (installed || optedOut) return;
    try {
      if (sessionStorage.getItem(SESSION_COUNTED_KEY) === "1") return;
      sessionStorage.setItem(SESSION_COUNTED_KEY, "1");
    } catch {
      /* private mode: still count once in memory */
    }

    const nextVisits = readInt(VISITS_KEY) + 1;
    writeInt(VISITS_KEY, nextVisits);
    setVisits(nextVisits);

    const lastRemind = readInt(LAST_REMIND_VISIT_KEY);
    const shouldAutoOpen =
      nextVisits === 1 ||
      nextVisits === 5 ||
      (nextVisits > 5 && nextVisits - lastRemind >= PWA_REMIND_EVERY_VISITS);
    if (shouldAutoOpen) {
      writeInt(LAST_REMIND_VISIT_KEY, nextVisits);
      writeFlag(SNOOZED_KEY, false);
      setSnoozed(false);
      setAutoOpenCard(true);
    }
  }, [installed, optedOut]);

  const acknowledgeCard = useCallback((choice: CardChoice) => {
    setAutoOpenCard(false);
    if (choice === "snooze") {
      writeFlag(SNOOZED_KEY, true);
      setSnoozed(true);
    } else if (choice === "optOut") {
      writeFlag(OPT_OUT_KEY, true);
      setOptedOut(true);
    }
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferred) return false;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    if (outcome !== "accepted") return false;
    setInstalled(true);
    return true;
  }, [deferred]);

  return {
    visible: !installed && !optedOut && !snoozed,
    ios,
    canNativePrompt: Boolean(deferred),
    promptInstall,
    acknowledgeCard,
    autoOpenCard,
    showRemindCheckbox: REMIND_CHECKBOX_VISITS.has(visits),
    showDontRemindCheckbox: visits >= PWA_OPT_OUT_AFTER_VISITS,
    remindEvery: PWA_REMIND_EVERY_VISITS,
  };
};
