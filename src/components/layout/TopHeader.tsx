import { motion } from "framer-motion";
import { Bell, ChevronDown, Trophy, Target, Star, User, ArrowLeft } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
interface LevelInfo {
  level: number;
  name: string;
  currentXP: number;
  requiredXP: number;
  benefits: string[];
  nextActions: { action: string; xp: number }[];
}

const levelData: LevelInfo = {
  level: 7,
  name: "Estrategista",
  currentXP: 2450,
  requiredXP: 3000,
  benefits: [
    "Acesso a Masterclasses exclusivas",
    "Badge de Estrategista",
    "Prioridade em mentorias",
  ],
  nextActions: [
    { action: "Completar desafio semanal", xp: 150 },
    { action: "Assistir próxima aula da trilha", xp: 50 },
    { action: "Participar de live", xp: 100 },
  ],
};

export function TopHeader() {
  const progressPercent = (levelData.currentXP / levelData.requiredXP) * 100;

  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex h-14 items-center justify-between px-4 md:px-8">
        {/* Back Button (mobile) / Page Title (desktop) */}
        <div className="flex items-center gap-3">
          {!isHome ? (
            <button 
              onClick={() => navigate(-1)}
              className="flex md:hidden h-8 w-8 items-center justify-center rounded-lg border border-border/50 transition-all hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4 text-foreground-muted" />
            </button>
          ) : null}
          <h1 className="hidden md:block text-base font-medium text-foreground">Início</h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* XP Progress */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="group flex items-center gap-2 md:gap-3 rounded-lg border border-secondary/30 bg-secondary/5 px-2 md:px-4 py-1.5 md:py-2 transition-all hover:border-secondary/50 hover:bg-secondary/10">
                <div className="flex items-center gap-2 md:gap-3">
                  <span className="rounded bg-accent px-1.5 md:px-2 py-0.5 text-[10px] md:text-xs font-semibold text-accent-foreground">
                    LVL {levelData.level}
                  </span>
                  <span className="text-xs md:text-sm font-medium text-foreground hidden sm:block">{levelData.name}</span>
                  <div className="xp-bar w-16 md:w-24 hidden sm:block">
                    <motion.div
                      className="xp-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <span className="text-[10px] md:text-xs text-foreground-muted hidden md:block">
                    {levelData.currentXP}/{levelData.requiredXP}
                  </span>
                </div>
                <ChevronDown className="h-3 w-3 md:h-4 md:w-4 text-secondary transition-transform group-data-[state=open]:rotate-180" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0">
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground">Nível {levelData.level} - {levelData.name}</h4>
                    <p className="text-sm text-foreground-muted">
                      {levelData.requiredXP - levelData.currentXP} XP para o próximo nível
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                    <Trophy className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <div className="mt-3 xp-bar">
                  <div className="xp-bar-fill" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>

              <div className="p-4">
                <h5 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <Star className="h-3 w-3 text-secondary" /> Benefícios Desbloqueados
                </h5>
                <ul className="space-y-1.5">
                  {levelData.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground-muted">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <DropdownMenuSeparator />

              <div className="p-4">
                <h5 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <Target className="h-3 w-3 text-secondary" /> Evolua Mais Rápido
                </h5>
                <ul className="space-y-2">
                  {levelData.nextActions.map((action, i) => (
                    <li key={i} className="flex items-center justify-between text-sm">
                      <span className="text-foreground-muted">{action.action}</span>
                      <span className="font-semibold text-primary">+{action.xp} XP</span>
                    </li>
                  ))}
                </ul>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <button className="relative flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/5 transition-all hover:border-secondary/50 hover:bg-secondary/10">
            <Bell className="h-3.5 w-3.5 md:h-4 md:w-4 text-secondary" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 md:h-4 md:w-4 items-center justify-center rounded-full bg-primary text-[8px] md:text-[10px] font-bold text-primary-foreground">
              3
            </span>
          </button>

          {/* Profile - Mobile Only */}
          <Link 
            to="/perfil"
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-lg border border-secondary/30 bg-secondary/5 transition-all hover:border-secondary/50 hover:bg-secondary/10"
          >
            <User className="h-3.5 w-3.5 text-secondary" />
          </Link>
        </div>
      </div>
    </header>
  );
}
