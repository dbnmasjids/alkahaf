/** Same `import()` calls as the router, so hover and idle prefetch load the real page chunks. */

export const loadInsights = () => import("@/pages/IslamicInsights");
export const loadAudio = () => import("@/pages/AudioLibrary");
export const loadWelfare = () => import("@/pages/WelfareProjects");
export const loadNotices = () => import("@/pages/Notices");
export const loadNotFound = () => import("@/pages/NotFound");

const byPath: Record<string, () => Promise<unknown>> = {
  "/islamic-insights": loadInsights,
  "/audio-library": loadAudio,
  "/welfare-projects": loadWelfare,
  "/notices": loadNotices,
};

export const prefetchPage = (to: string) => {
  void byPath[to.split(/[?#]/)[0]]?.();
};

export const prefetchOnIntent = (to: string) => ({
  onPointerEnter: () => prefetchPage(to),
  onFocus: () => prefetchPage(to),
});

/** Other routes and homepage popups, once the browser is idle. */
export const prefetchIdleAssets = () => {
  Object.values(byPath).forEach((load) => void load());
  void loadNotFound();
  void import("@/components/notices/NoticePosterDialog");
  void import("@/components/pwa/PwaInstallCard");
  void import("@/components/layout/FooterModals");
};
