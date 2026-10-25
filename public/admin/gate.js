/**
 * Shared date-code gate helpers for /admin/ and /admin/lock.html.
 */
(() => {
  const STORAGE_KEY = "alkahaf:admin-gate";
  const PIN_LENGTH = 4;

  /** A first lock against casual visitors only; the editor password is the second lock. */
  const dateCode = (now = new Date()) =>
    String(now.getDate()).padStart(2, "0") + String(now.getMonth() + 1).padStart(2, "0");

  /** Today's digits plus 0, padded with decoys picked the same way all day, as six sorted keys and 0. */
  const dialKeys = (now = new Date()) => {
    const required = new Set([...dateCode(now), "0"]);
    const leftovers = ["1", "2", "3", "4", "5", "6", "7", "8", "9"].filter((digit) => !required.has(digit));
    let seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const rand = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
    for (let i = leftovers.length - 1; i > 0; i -= 1) {
      const j = rand() % (i + 1);
      [leftovers[i], leftovers[j]] = [leftovers[j], leftovers[i]];
    }
    const keys = new Set(required);
    for (const digit of leftovers) {
      if (keys.size >= 7) break;
      keys.add(digit);
    }
    return [...[...keys].filter((digit) => digit !== "0").sort(), "0"];
  };

  /** Local calendar date, so an unlock stops working at the admin's own midnight. */
  const dayStamp = (now = new Date()) =>
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const isUnlocked = () => {
    const stamp = dayStamp();
    let unlocked = false;
    for (const store of [localStorage, sessionStorage]) {
      if (store.getItem(STORAGE_KEY) === stamp) unlocked = true;
      else store.removeItem(STORAGE_KEY);
    }
    return unlocked;
  };

  const unlock = (remember, now = new Date()) => {
    (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, dayStamp(now));
    (remember ? sessionStorage : localStorage).removeItem(STORAGE_KEY);
  };

  const attachPeek = (root = document) => {
    const eyeOpen =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/></svg>';
    const eyeOff =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.1A11 11 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3.3 4.4"/><path d="M6.1 6.1A18 18 0 0 0 2 12s3.5 7 10 7a11 11 0 0 0 4.4-.9"/></svg>';
    root.querySelectorAll("input[type=password]").forEach((input) => {
      if (input.parentElement?.classList.contains("secret")) return;
      const wrap = document.createElement("div");
      wrap.className = "secret";
      input.parentElement.insertBefore(wrap, input);
      wrap.appendChild(input);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "peek";
      button.setAttribute("aria-label", "Show password");
      button.setAttribute("aria-pressed", "false");
      if (input.id) button.setAttribute("aria-controls", input.id);
      button.innerHTML = eyeOpen;
      button.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        button.setAttribute("aria-pressed", String(show));
        button.setAttribute("aria-label", show ? "Hide password" : "Show password");
        button.innerHTML = show ? eyeOff : eyeOpen;
      });
      wrap.appendChild(button);
    });
  };

  const attachGlow = (gate) => {
    if (!gate || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const glow = document.getElementById("glow");
    if (!glow) return;
    gate.addEventListener("pointermove", (event) => {
      const rect = gate.getBoundingClientRect();
      glow.style.setProperty("--glow-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      glow.style.setProperty("--glow-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
      glow.classList.add("is-active");
    });
    gate.addEventListener("pointerleave", () => glow.classList.remove("is-active"));
  };

  window.AlkahafGate = {
    STORAGE_KEY,
    PIN_LENGTH,
    dateCode,
    dialKeys,
    dayStamp,
    isUnlocked,
    unlock,
    attachPeek,
    attachGlow,
  };
})();
