import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/AppSidebar";
import { NotificationCenter } from "./components/NotificationCenter";
import IsabellaWidget from "./components/IsabellaWidget";
import { CrystalToolbar } from "./components/CrystalToolbar";
import { lazy, Suspense } from "react";
import { BackgroundEffects } from "./components/BackgroundEffects";

// Lazy load pages for performance
const Home = lazy(() => import("./pages/Home"));
const Profile = lazy(() => import("./pages/Profile"));
const DreamSpaces = lazy(() => import("./pages/DreamSpaces"));
const Chat = lazy(() => import("./pages/Chat"));
const Lives = lazy(() => import("./pages/Lives"));
const Membership = lazy(() => import("./pages/Membership"));
const CrisisMonitor = lazy(() => import("./pages/CrisisMonitor"));
const Gallery = lazy(() => import("./pages/Gallery"));
const BookPI = lazy(() => import("./pages/BookPI"));
const Settings = lazy(() => import("./pages/Settings"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Documentation = lazy(() => import("./pages/Documentation"));
const Audits = lazy(() => import("./pages/Audits"));
const Channels = lazy(() => import("./pages/Channels"));
const Groups = lazy(() => import("./pages/Groups"));
const SensoryConcerts = lazy(() => import("./pages/SensoryConcerts"));
const IsabellaChat = lazy(() => import("./pages/IsabellaChat"));
const Economy = lazy(() => import("./pages/Economy"));
const DAO = lazy(() => import("./pages/DAO"));
const KAOSAudio = lazy(() => import("./pages/KAOSAudio"));
const Sentinel = lazy(() => import("./pages/Sentinel"));
const Dekateotl = lazy(() => import("./pages/Dekateotl"));
const Store = lazy(() => import("./pages/Store"));
const DataGit = lazy(() => import("./pages/DataGit"));
const Singularity = lazy(() => import("./pages/Singularity"));
const ParadigmWall = lazy(() => import("./pages/ParadigmWall"));
const RDMDigital = lazy(() => import("./pages/RDMDigital"));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
  </div>
);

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
            <CrystalToolbar position="left" />
            <CrystalToolbar position="right" />
            <div className="flex-1 flex flex-col">
              <header className="h-14 flex items-center justify-end px-6 border-b border-border/40 bg-background/95 backdrop-blur-sm">
                <NotificationCenter />
              </header>
              <main className="flex-1 overflow-auto">
                <IsabellaWidget />
                <Suspense fallback={<PageLoader />}>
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
                    <Route path="/rdm" element={<RDMDigital />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
