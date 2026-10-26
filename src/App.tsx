import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/layout/ErrorBoundary";
import LoadingSpinner from "@/components/layout/LoadingSpinner";
import PwaInstallFab from "@/components/pwa/PwaInstallFab";
import PwaUpdateToast from "@/components/pwa/PwaUpdateToast";
import ScrollManager from "@/components/layout/ScrollManager";
import SkipLink from "@/components/layout/SkipLink";
import Index from "@/pages/Index";
import { loadAudio, loadInsights, loadNotFound, loadNotices, loadWelfare, prefetchIdleAssets } from "@/lib/prefetch";

const IslamicInsights = lazy(loadInsights);
const AudioLibrary = lazy(loadAudio);
const WelfareProjects = lazy(loadWelfare);
const Notices = lazy(loadNotices);
const NotFound = lazy(loadNotFound);
/** Admin tool: visitors never prefetch it. */
const AudioConverter = lazy(() => import("@/pages/AudioConverter"));

/** Static files in `public/admin/`; send hosts that route these paths to the app over to the HTML. */
const AdminRedirect = ({ to }: { to: string }) => {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
};

/** Fetches the other pages and homepage popups once the browser is idle so opening them is instant. */
const usePrefetchPages = () => {
  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetchIdleAssets, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(prefetchIdleAssets, 800);
    return () => window.clearTimeout(id);
  }, []);
};

const App = () => {
  usePrefetchPages();

  return (
    <ErrorBoundary>
      <BrowserRouter future={{ v7_startTransition: true }}>
        <SkipLink />
        <ScrollManager />
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/islamic-insights" element={<IslamicInsights />} />
            <Route path="/audio-library" element={<AudioLibrary />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/welfare-projects" element={<WelfareProjects />} />
            <Route path="/tools/audio-converter" element={<AudioConverter />} />
            <Route path="/admin" element={<AdminRedirect to="/admin/index.html" />} />
            <Route path="/admin/lock" element={<AdminRedirect to="/admin/lock.html" />} />
            <Route path="/admin/guide" element={<AdminRedirect to="/admin/guide.html" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <PwaInstallFab />
        <PwaUpdateToast />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
