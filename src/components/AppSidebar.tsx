import { Home, User, Radio, Users, MessageSquare, Sparkles, FileText, Shield, Settings, BookOpen, Music, AlertTriangle, Database, Coins, Vote, Eye, Brain, Code, Zap, Gift, Github, Atom } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Inicio", url: "/", icon: Home },
  { title: "Perfil", url: "/profile", icon: User },
  { title: "Isabella AI", url: "/isabella", icon: MessageSquare },
  { title: "Chat", url: "/chat", icon: MessageSquare },
  { title: "DreamSpaces", url: "/dreamspaces", icon: Sparkles },
];

const communityItems = [
  { title: "Canales", url: "/channels", icon: Radio },
  { title: "Grupos", url: "/groups", icon: Users },
  { title: "Lives", url: "/lives", icon: Radio },
  { title: "Conciertos Sensoriales", url: "/sensory-concerts", icon: Music },
  { title: "TAMV Credits", url: "/economy", icon: Coins },
  { title: "DAO Governance", url: "/dao", icon: Vote },
];

const institutionalItems = [
  { title: "Documentación TAMV", url: "/documentation", icon: BookOpen },
  { title: "Book PI", url: "/book-pi", icon: FileText },
  { title: "Auditorías", url: "/audits", icon: Shield },
  { title: "Monitor de Crisis", url: "/crisis", icon: AlertTriangle },
  { title: "Galería", url: "/gallery", icon: Database },
  { title: "KAOS Audio 3D", url: "/kaos-audio", icon: Music },
  { title: "Anubis Sentinel", url: "/sentinel", icon: Eye },
  { title: "DEKATEOTL", url: "/dekateotl", icon: Brain },
  { title: "Tienda", url: "/store", icon: Gift },
  { title: "DataGit", url: "/datagit", icon: Github },
  { title: "Singularity", url: "/singularity", icon: Atom },
];

const settingsItems = [
  { title: "Membresía", url: "/membership", icon: Sparkles },
  { title: "Configuración", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const hasActiveInGroup = (items: typeof mainItems) => items.some((i) => isActive(i.url));

  return (
    <Sidebar className="border-r border-primary/20 bg-gradient-to-b from-background via-background/95 to-primary/5">
      <div className="flex items-center justify-between p-4 border-b border-primary/20">
        {!collapsed && (
          <h2 className="text-lg font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
            TAMV DM-X4™
          </h2>
        )}
        <SidebarTrigger className="hover:bg-primary/10 rounded-lg transition-colors" />
      </div>

      <SidebarContent className="space-y-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-primary/70">Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-primary/10 transition-all duration-200"
                      activeClassName="bg-gradient-to-r from-primary/20 to-purple-500/20 text-primary font-medium border-l-2 border-primary"
                    >
                      <item.icon className={`${collapsed ? "" : "mr-2"} h-4 w-4`} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-purple-400/70">Comunidad</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {communityItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="hover:bg-purple-500/10 transition-all duration-200"
                      activeClassName="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 font-medium border-l-2 border-purple-400"
                    >
                      <item.icon className={`${collapsed ? "" : "mr-2"} h-4 w-4`} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-pink-400/70">Institucional</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {institutionalItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="hover:bg-pink-500/10 transition-all duration-200"
                      activeClassName="bg-gradient-to-r from-pink-500/20 to-primary/20 text-pink-400 font-medium border-l-2 border-pink-400"
                    >
                      <item.icon className={`${collapsed ? "" : "mr-2"} h-4 w-4`} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground/70">Configuración</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="hover:bg-muted/50 transition-all duration-200"
                      activeClassName="bg-muted text-foreground font-medium border-l-2 border-foreground"
                    >
                      <item.icon className={`${collapsed ? "" : "mr-2"} h-4 w-4`} />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
