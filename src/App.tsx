import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/AppSidebar";
import { NotificationCenter } from "./components/NotificationCenter";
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
import Documentation from "./pages/Documentation";
import Audits from "./pages/Audits";
import Channels from "./pages/Channels";
import Groups from "./pages/Groups";
import SensoryConcerts from "./pages/SensoryConcerts";
import IsabellaChat from "./pages/IsabellaChat";
import Economy from "./pages/Economy";
import DAO from "./pages/DAO";
import KAOSAudio from "./pages/KAOSAudio";
import Sentinel from "./pages/Sentinel";
import Dekateotl from "./pages/Dekateotl";
import Store from "./pages/Store";
import DataGit from "./pages/DataGit";
import Singularity from "./pages/Singularity";
import ParadigmWall from "./pages/ParadigmWall";
import { BackgroundEffects } from "./components/BackgroundEffects";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-background dark relative">
            <BackgroundEffects />
            <AppSidebar />
            <div className="flex-1 flex flex-col">
              <header className="h-14 flex items-center justify-end px-6 border-b border-border/40 bg-background/95 backdrop-blur-sm">
                <NotificationCenter />
              </header>
              <main className="flex-1 overflow-auto">
                <IsabellaWidget />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/dreamspaces" element={<DreamSpaces />} />
                  <Route path="/chat" element={<Chat />} />
                  <Route path="/isabella" element={<IsabellaChat />} />
                  <Route path="/lives" element={<Lives />} />
                  <Route path="/membership" element={<Membership />} />
                  <Route path="/crisis" element={<CrisisMonitor />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/book-pi" element={<BookPI />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/documentation" element={<Documentation />} />
                  <Route path="/audits" element={<Audits />} />
                  <Route path="/channels" element={<Channels />} />
                  <Route path="/groups" element={<Groups />} />
                  <Route path="/sensory-concerts" element={<SensoryConcerts />} />
                  <Route path="/economy" element={<Economy />} />
                  <Route path="/dao" element={<DAO />} />
              <Route path="/kaos-audio" element={<KAOSAudio />} />
              <Route path="/sentinel" element={<Sentinel />} />
              <Route path="/dekateotl" element={<Dekateotl />} />
              <Route path="/store" element={<Store />} />
              <Route path="/datagit" element={<DataGit />} />
              <Route path="/singularity" element={<Singularity />} />
              <Route path="/paradigm-wall" element={<ParadigmWall />} />
              <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
