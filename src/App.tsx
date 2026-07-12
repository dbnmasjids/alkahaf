import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const IslamicInsights = lazy(() => import("./pages/IslamicInsights"));
const AudioLibrary = lazy(() => import("./pages/AudioLibrary"));
const WelfareProjects = lazy(() => import("./pages/WelfareProjects"));
const Notices = lazy(() => import("./pages/Notices"));

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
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
);

export default App;
