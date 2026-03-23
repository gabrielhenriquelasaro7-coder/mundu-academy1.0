import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, ChevronDown, Trophy, Target, Star } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import munduLogo from "@/assets/mundu-logo-horizontal.webp";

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

export function GlobalHeader() {
  const [showNotifications, setShowNotifications] = useState(false);
  const progressPercent = (levelData.currentXP / levelData.requiredXP) * 100;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img 
            src={munduLogo} 
            alt="Mundu" 
            className="h-8 w-auto"
          />
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* XP Progress */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="group flex items-center gap-3 rounded-lg border border-border-subtle bg-background-elevated px-3 py-2 transition-all hover:border-primary/30 hover:bg-background-hover">
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1.5">
                    <span className="level-badge text-xs">LVL {levelData.level}</span>
                    <span className="text-xs font-medium text-foreground-muted">{levelData.name}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="xp-bar w-24">
                      <motion.div
                        className="xp-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-foreground-subtle">
                      {levelData.currentXP}/{levelData.requiredXP}
                    </span>
                  </div>
                </div>
                <ChevronDown className="h-4 w-4 text-foreground-subtle transition-transform group-data-[state=open]:rotate-180" />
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
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Trophy className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-3 xp-bar">
                  <div className="xp-bar-fill" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>

              <div className="p-4">
                <h5 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <Star className="h-3 w-3" /> Benefícios Desbloqueados
                </h5>
                <ul className="space-y-1.5">
                  {levelData.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground-muted">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <DropdownMenuSeparator />

              <div className="p-4">
                <h5 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                  <Target className="h-3 w-3" /> Evolua Mais Rápido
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
          <button className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-background-elevated transition-all hover:border-primary/30 hover:bg-background-hover">
            <Bell className="h-5 w-5 text-foreground-muted" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              3
            </span>
          </button>

          {/* Avatar */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border-2 border-primary/50 transition-all hover:border-primary">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=player1"
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Meu Perfil</DropdownMenuItem>
              <DropdownMenuItem>Configurações</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
