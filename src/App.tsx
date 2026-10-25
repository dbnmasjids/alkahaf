import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "@/components/layout/ErrorBoundary";
import LoadingSpinner from "@/components/layout/LoadingSpinner";
import PwaInstallFab from "@/components/pwa/PwaInstallFab";
import PwaUpdateToast from "@/components/pwa/PwaUpdateToast";
import ScrollManager from "@/components/layout/ScrollManager";
import SkipLink from "@/components/layout/SkipLink";
import Index from "@/pages/Index";

const pageImports = {
  insights: () => import("@/pages/IslamicInsights"),
  audio: () => import("@/pages/AudioLibrary"),
  welfare: () => import("@/pages/WelfareProjects"),
  notices: () => import("@/pages/Notices"),
  notFound: () => import("@/pages/NotFound"),
};

const IslamicInsights = lazy(pageImports.insights);
const AudioLibrary = lazy(pageImports.audio);
const WelfareProjects = lazy(pageImports.welfare);
const Notices = lazy(pageImports.notices);
const NotFound = lazy(pageImports.notFound);
/** Admin tool: left out of `pageImports` so visitors never prefetch it. */
const AudioConverter = lazy(() => import("@/pages/AudioConverter"));

const popupImports = [() => import("@/components/notices/NoticePosterDialog"), () => import("@/components/pwa/PwaInstallCard")];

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
    const prefetch = () => [...Object.values(pageImports), ...popupImports].forEach((load) => void load());
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetch, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(prefetch, 2000);
    return () => window.clearTimeout(id);
  }, []);
};

const App = () => {
  usePrefetchPages();

  return (
    <ErrorBoundary>
      <BrowserRouter>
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
