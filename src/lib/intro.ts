import { prefersReducedMotion } from "./motion";

/** Skip the intro for crawlers so they see the homepage at once. Same content either way. */
const isSeoCrawler = () =>
  /Googlebot|Google-InspectionTool|bingbot|BingPreview|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Applebot/i.test(
    navigator.userAgent,
  );

const SEEN_KEY = "alkahaf-intro-seen";

const landedOnHome = window.location.pathname === "/";
let playedThisLoad = false;

/** The intro plays only when a visit starts on the homepage, once per browser session, and never for reduced-motion users. */
export const shouldPlayIntro = () => {
  if (!landedOnHome || playedThisLoad || isSeoCrawler()) {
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
