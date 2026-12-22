/**
 * Locks the GitHub token and Backblaze upload key behind an editor password.
 * The password never leaves this browser; only an encrypted copy is stored in vault.json.
 */
(() => {
  const REPO = "simtechbt/alkahaf";
  const BRANCH = "main";
  const VAULT_PATH = "public/admin/vault.json";
  const VAULT_URL = "/admin/vault.json";
  const USER_KEY = "sveltia-cms.user";
  const PREFS_KEY = "sveltia-cms.prefs";
  const B2_SERVICE = "backblaze_b2";
  /** Same check Sveltia CMS 0.252 uses before it accepts a Backblaze application key. */
  const B2_KEY_PATTERN = /^[A-Za-z0-9/+=]{30,}$/;
  /** Add addresses here to grow the locked reminder list. Mail is not sent yet. */
  const NOTIFY_EMAILS = ["alkahafpublications@gmail.com", "simtechx@gmail.com"];
  const ITERATIONS = 210000;

  /** Whole days from today to the expiry calendar date. Negative means it has already passed. */
  const daysUntilExpiry = (iso) => {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const [year, month, day] = iso.split("-").map(Number);
    const end = Date.UTC(year, month - 1, day);
    const now = new Date();
    const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((end - start) / 86400000);
  };

  /** 14-day notice until day 11, 10-day notice until day 8, then the last-7-days notice. */
  const expiryStage = (days) => {
    if (days === null || days > 14) return null;
    if (days >= 11) return "14";
    if (days >= 8) return "10";
    return "7";
  };

  const bytesToB64 = (bytes) => btoa(Array.from(new Uint8Array(bytes), (b) => String.fromCharCode(b)).join(""));
  const b64ToBytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

  const githubHeaders = (token) => ({
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
  });

  const deriveKey = async (password, salt, iterations) => {
    const material = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveKey"],
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  };

  const encryptToken = async (token, password) => {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt, ITERATIONS);
    const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(token));
    return { v: 1, iter: ITERATIONS, salt: bytesToB64(salt), iv: bytesToB64(iv), data: bytesToB64(data) };
  };

  const decryptToken = async (vault, password) => {
    const key = await deriveKey(password, b64ToBytes(vault.salt), vault.iter || ITERATIONS);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64ToBytes(vault.iv) }, key, b64ToBytes(vault.data));
    return new TextDecoder().decode(plain);
  };

  /** Encrypts the GitHub token and Backblaze key together. Older vaults are a GitHub token string only. */
  const encryptLock = ({ github, b2 }, password) => encryptToken(JSON.stringify({ github, b2: b2 || "" }), password);

  const decryptLock = async (vault, password) => {
    const plain = await decryptToken(vault, password);
    try {
      const parsed = JSON.parse(plain);
      if (parsed && typeof parsed.github === "string") {
        return { github: parsed.github, b2: typeof parsed.b2 === "string" ? parsed.b2 : "" };
      }
    } catch {
      /* Vaults saved before the Backblaze key was included decrypt as a raw GitHub token. */
    }
    return { github: plain, b2: "" };
  };

  /** Writes the Backblaze key where Sveltia CMS reads it, so the file picker does not ask again. */
  const storeMediaKey = (b2) => {
    if (!b2 || !B2_KEY_PATTERN.test(b2)) return;
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || "null") || {};
    } catch {
      prefs = {};
    }
    prefs.apiKeys = { ...prefs.apiKeys, [B2_SERVICE]: b2 };
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  };

  const fetchGithubUser = async (token) => {
    const response = await fetch("https://api.github.com/user", { headers: githubHeaders(token) });
    if (!response.ok) return null;
    return response.json();
  };

  const toCmsUser = (token, profile) => ({
    backendName: "github",
    token,
    name: profile.name || profile.login,
    login: profile.login,
    email: profile.email || "",
    avatarURL: profile.avatar_url || "",
    profileURL: profile.html_url || "",
  });

  const readStoredUser = () => {
    try {
      const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
      return user?.backendName === "github" && user.token ? user : null;
    } catch {
      return null;
    }
  };

  const storeUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
  const clearUser = () => localStorage.removeItem(USER_KEY);

  const validStoredUser = async () => {
    const user = readStoredUser();
    if (!user) return null;
    try {
      const response = await fetch("https://api.github.com/user", { headers: githubHeaders(user.token) });
      if (response.status === 401 || response.status === 403) {
        clearUser();
        return null;
      }
      if (!response.ok) return user;
      storeUser(toCmsUser(user.token, await response.json()));
      return readStoredUser();
    } catch {
      return user;
    }
  };

  const SERVER_URL = "/api/admin-unlock";

  /**
   * Asks the Vercel function for the keys stored in Vercel environment variables.
   * status is "ok", "unauthorized", or "unavailable". Unavailable means the
   * function is missing or its secrets are not set, so vault.json can be used.
   */
  const loadServerLock = async (credentials) => {
    try {
      const response = await fetch(SERVER_URL, {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(credentials),
      });
      const type = response.headers.get("content-type") || "";
      if (!type.includes("application/json")) return { status: "unavailable" };
      const body = await response.json().catch(() => null);
      if (response.status === 401) return { status: "unauthorized" };
      if (response.ok && body?.github && body?.b2) {
        return {
          status: "ok",
          github: body.github,
          b2: body.b2,
          expires: typeof body.expires === "string" ? body.expires : "",
        };
      }
      return { status: "unavailable" };
    } catch {
      return { status: "unavailable" };
    }
  };

  const serverLockConfigured = async () => {
    try {
      const response = await fetch(SERVER_URL, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      const type = response.headers.get("content-type") || "";
      if (!response.ok || !type.includes("application/json")) return false;
      const body = await response.json().catch(() => null);
      return body?.configured === true;
    } catch {
      return false;
    }
  };

  const loadVault = async () => {
    const response = await fetch(VAULT_URL, { cache: "no-store" });
    if (!response.ok) return null;
    try {
      const vault = await response.json();
      return vault?.data && vault.salt && vault.iv ? vault : null;
    } catch {
      return null;
    }
  };

  const saveVault = async (token, vault) => {
    const api = `https://api.github.com/repos/${REPO}/contents/${VAULT_PATH}`;
    const existing = await fetch(api, { headers: githubHeaders(token) });
    const sha = existing.ok ? (await existing.json()).sha : undefined;
    const put = await fetch(api, {
      method: "PUT",
      headers: { ...githubHeaders(token), "Content-Type": "application/json" },
      body: JSON.stringify({
        message: "Admin: update editor lock",
        content: bytesToB64(new TextEncoder().encode(`${JSON.stringify(vault, null, 2)}\n`)),
        branch: BRANCH,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) {
      throw new Error(
        put.status === 401 || put.status === 403
          ? "GitHub refused to save the password lock. Check the token's Contents permission."
          : "Could not save the password lock to GitHub.",
      );
    }
  };

  const signIn = async (token) => {
    const profile = await fetchGithubUser(token);
    if (!profile) throw new Error("That GitHub token is not valid, or it has expired.");
    const user = toCmsUser(token, profile);
    storeUser(user);
    return user;
  };

  window.AlkahafVault = {
    REPO,
    NOTIFY_EMAILS,
    B2_KEY_PATTERN,
    daysUntilExpiry,
    expiryStage,
    encryptLock,
    decryptLock,
    storeMediaKey,
    loadVault,
    loadServerLock,
    serverLockConfigured,
    readStoredUser,
    saveVault,
    validStoredUser,
    signIn,
    clearUser,
  };
})();
