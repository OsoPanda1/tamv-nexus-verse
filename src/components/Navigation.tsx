import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  User, 
  MessageCircle, 
  Radio, 
  CreditCard, 
  Sparkles, 
  AlertTriangle,
  Image,
  BookOpen,
  Settings,
  LogOut,
  LogIn
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const navItems = [
    { path: "/", label: "Inicio", icon: Home },
    { path: "/profile", label: "Perfil", icon: User },
    { path: "/dreamspaces", label: "DreamSpaces", icon: Sparkles },
    { path: "/chat", label: "Chat", icon: MessageCircle },
    { path: "/lives", label: "Lives", icon: Radio },
    { path: "/membership", label: "Membresía", icon: CreditCard },
    { path: "/crisis", label: "Crisis Monitor", icon: AlertTriangle },
    { path: "/gallery", label: "Galería", icon: Image },
    { path: "/book-pi", label: "Book PI", icon: BookOpen },
    { path: "/settings", label: "Ajustes", icon: Settings },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-glow">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-xl font-bold gradient-text">TAMV Online</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      "gap-2 transition-all",
                      isActive && "bg-primary/10 text-primary"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <Button 
                size="sm" 
                variant="outline" 
                onClick={signOut} 
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                Salir
              </Button>
            ) : (
              <>
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => navigate("/auth")} 
                  className="hidden md:flex gap-2"
                >
                  <LogIn className="h-4 w-4" />
                  Entrar
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => navigate("/auth")} 
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
                >
                  Comenzar
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
