import { prefersReducedMotion } from "./motion";

const SEEN_KEY = "alkahaf-intro-seen";

const landedOnHome = window.location.pathname === "/";
let playedThisLoad = false;

/** The intro plays only when a visit starts on the homepage, once per browser session, and never for reduced-motion users. */
export const shouldPlayIntro = () => {
  if (!landedOnHome || playedThisLoad) {
    return false;
  }
  try {
    return !sessionStorage.getItem(SEEN_KEY) && !prefersReducedMotion();
  } catch {
    return false;
  }
};

export const markIntroPlayed = () => {
  playedThisLoad = true;
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage can be blocked in private browsing; the in-memory flag still prevents replays this visit.
  }
};
