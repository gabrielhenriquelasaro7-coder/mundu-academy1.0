import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  BookOpen,
  Route,
  Radio,
  Target,
  Users,
  User,
  Settings,
  ChevronLeft,
  Brain,
  PlayCircle,
  TrendingUp,
  StickyNote,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebarContext } from "@/contexts/SidebarContext";
import munduLogo from "@/assets/mundu-logo-horizontal.webp";
import munduLogoIcon from "@/assets/mundu-logo-icon.png";

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  highlight?: boolean;
}

const navItems: NavItem[] = [
  { icon: Home, label: "Início", path: "/" },
  { icon: PlayCircle, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
  { icon: BookOpen, label: "Insumos", path: "/insumos" },
  { icon: Users, label: "Networking", path: "/networking" },
];

const bottomItems: NavItem[] = [
  { icon: User, label: "Meu Perfil", path: "/perfil" },
  { icon: Settings, label: "Configurações", path: "/config" },
];

export function AppSidebar() {
  const { collapsed, setCollapsed, sidebarWidth, isMobile } = useSidebarContext();
  const location = useLocation();

  // Não renderizar sidebar em mobile
  if (isMobile) {
    return null;
  }

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarWidth }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed left-0 top-0 z-40 h-screen border-r border-border/30 bg-background hidden md:block"
      >
        <div className="flex h-full flex-col">
          {/* Logo - Grande e Visível */}
          <div className="flex h-28 items-center justify-center border-b border-border/30 px-4 py-4">
            <Link to="/" className="flex items-center justify-center w-full">
              <AnimatePresence mode="wait">
                {collapsed ? (
                  <motion.img
                    key="collapsed"
                    src={munduLogoIcon}
                    alt="MUNDU"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="h-14 w-14 rounded-xl object-contain"
                  />
                ) : (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex justify-center"
                  >
                    <img 
                      src={munduLogo} 
                      alt="MUNDU Academy" 
                      className="h-20 w-auto max-w-[220px]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 py-6 px-3 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200",
                    collapsed && "justify-center px-3",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "text-foreground-muted hover:bg-secondary/10 hover:text-secondary"
                  )}
                >
                  <div className={cn(
                    "flex items-center justify-center w-6 h-6 flex-shrink-0",
                    isActive && "text-primary-foreground"
                  )}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span 
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </nav>

          {/* Bottom Navigation */}
          <div className="border-t border-border/30 py-4 px-3 space-y-1">
            {bottomItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200",
                    collapsed && "justify-center px-3",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : item.highlight
                      ? "text-secondary hover:bg-secondary/10 border border-secondary/30"
                      : "text-foreground-muted hover:bg-secondary/10 hover:text-secondary"
                  )}
                >
                  <div className={cn(
                    "flex items-center justify-center w-6 h-6 flex-shrink-0",
                    isActive ? "text-primary-foreground" : item.highlight ? "text-secondary" : ""
                  )}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span 
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-sm font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </div>

          {/* Collapse Toggle */}
          <motion.button
            onClick={() => setCollapsed(!collapsed)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 items-center justify-center border-t border-border/30 text-foreground-muted transition-colors hover:bg-secondary/10 hover:text-secondary"
          >
            <motion.div
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.div>
          </motion.button>
        </div>
      </motion.aside>
    </>
  );
}
