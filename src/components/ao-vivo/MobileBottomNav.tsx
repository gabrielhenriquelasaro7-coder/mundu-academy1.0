import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Route, Radio, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

export const MobileBottomNav = () => {
  const location = useLocation();

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around bg-background/95 backdrop-blur-lg border-t border-border/30 py-1.5 px-2 safe-area-inset-bottom">
        {navItems.slice(0, 5).map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-colors min-w-0 flex-1",
                isActive ? "text-primary" : "text-foreground-muted"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && item.path === "/ao-vivo" && "text-live")} />
              <span className="text-[9px] font-medium truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom padding for mobile nav */}
      <div className="h-16 md:hidden" />
    </>
  );
};
