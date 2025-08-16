import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AdminProvider } from "@/components/admin/AdminProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import IslamicInsights from "./pages/IslamicInsights";
import AudioLibrary from "./pages/AudioLibrary";
import WelfareProjects from "./pages/WelfareProjects";
import Notices from "./pages/Notices";
import Auth from "./pages/Auth";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AdminProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/islamic-insights" element={<IslamicInsights />} />
            <Route path="/audio-library" element={<AudioLibrary />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/welfare-projects" element={<WelfareProjects />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AdminProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
