import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingSpinner from "./components/LoadingSpinner";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const IslamicInsights = lazy(() => import("./pages/IslamicInsights"));
const AudioLibrary = lazy(() => import("./pages/AudioLibrary"));
const WelfareProjects = lazy(() => import("./pages/WelfareProjects"));
const Notices = lazy(() => import("./pages/Notices"));

const App = () => (
  <ErrorBoundary>
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/islamic-insights" element={<IslamicInsights />} />
          <Route path="/audio-library" element={<AudioLibrary />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/welfare-projects" element={<WelfareProjects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </ErrorBoundary>
);

export default App;
