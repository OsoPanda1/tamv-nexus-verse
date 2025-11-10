import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import IsabellaWidget from "./components/IsabellaWidget";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import DreamSpaces from "./pages/DreamSpaces";
import Chat from "./pages/Chat";
import Lives from "./pages/Lives";
import Membership from "./pages/Membership";
import CrisisMonitor from "./pages/CrisisMonitor";
import Gallery from "./pages/Gallery";
import BookPI from "./pages/BookPI";
import Settings from "./pages/Settings";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background dark">
          <Navigation />
          <IsabellaWidget />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/dreamspaces" element={<DreamSpaces />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/lives" element={<Lives />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/crisis" element={<CrisisMonitor />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/book-pi" element={<BookPI />} />
            <Route path="/settings" element={<Settings />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
