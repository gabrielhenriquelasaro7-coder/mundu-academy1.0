import { motion } from "framer-motion";
import { Target, Users, Clock, Trophy, ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: "weekly" | "monthly" | "flash";
  xpReward: number;
  participants: number;
  deadline: string;
  badge?: string;
  progress?: number;
  difficulty: "easy" | "medium" | "hard";
}

const challenges: Challenge[] = [
  {
    id: "1",
    title: "Case de Growth Hacking",
    description: "Documente uma estratégia de crescimento e apresente resultados mensuráveis",
    type: "weekly",
    xpReward: 500,
    participants: 234,
    deadline: "4 dias",
    badge: "Growth Master",
    difficulty: "hard",
  },
  {
    id: "2",
    title: "Pitch de 60 segundos",
    description: "Grave um pitch sobre seu projeto ou ideia de negócio",
    type: "flash",
    xpReward: 150,
    participants: 89,
    deadline: "12 horas",
    difficulty: "easy",
  },
  {
    id: "3",
    title: "Análise de Mercado",
    description: "Faça uma análise completa de um mercado de sua escolha",
    type: "monthly",
    xpReward: 1200,
    participants: 456,
    deadline: "18 dias",
    badge: "Analyst Pro",
    progress: 35,
    difficulty: "hard",
  },
];

const typeStyles = {
  weekly: { bg: "bg-secondary/10", border: "border-secondary/20", text: "text-secondary", label: "Semanal" },
  monthly: { bg: "bg-accent/10", border: "border-accent/20", text: "text-accent", label: "Mensal" },
  flash: { bg: "bg-primary/10", border: "border-primary/20", text: "text-primary", label: "Relâmpago" },
};

const difficultyStyles = {
  easy: { color: "text-secondary", label: "Fácil" },
  medium: { color: "text-warning", label: "Médio" },
  hard: { color: "text-accent", label: "Difícil" },
};

export function ChallengesSection() {
  return (
    <section className="py-3 sm:py-6">
      <div className="rounded-xl sm:rounded-2xl border border-border/50 bg-muted/30 p-3 sm:p-6">
        {/* Header */}
        <div className="mb-3 sm:mb-6 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-primary/10 flex-shrink-0">
              <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-semibold text-foreground truncate">Desafios Ativos</h2>
              <p className="text-[10px] sm:text-sm text-foreground-muted hidden sm:block">Prove seu valor e ganhe recompensas</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 text-foreground-muted hover:text-foreground text-xs sm:text-sm px-2 sm:px-3 h-8">
            <span className="hidden sm:inline">Ver todos</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Button>
        </div>

        {/* Challenges Grid - Compact on mobile */}
        <div className="grid gap-2.5 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge, index) => {
            const typeStyle = typeStyles[challenge.type];
            const diffStyle = difficultyStyles[challenge.difficulty];

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`h-full rounded-lg sm:rounded-xl border ${typeStyle.border} bg-background p-3 sm:p-5 transition-all hover:border-secondary/30`}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2 sm:mb-4">
                    <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-medium ${typeStyle.bg} ${typeStyle.text}`}>
                      {challenge.type === "flash" && <Flame className="inline h-2.5 w-2.5 sm:h-3 sm:w-3 mr-0.5 sm:mr-1" />}
                      {typeStyle.label}
                    </span>
                    <span className={`text-[10px] sm:text-xs font-medium ${diffStyle.color}`}>
                      {diffStyle.label}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xs sm:text-base font-medium text-foreground mb-1 sm:mb-2 group-hover:text-secondary transition-colors line-clamp-1 sm:line-clamp-none">
                    {challenge.title}
                  </h3>
                  <p className="text-[10px] sm:text-sm text-foreground-muted mb-2 sm:mb-4 line-clamp-1 sm:line-clamp-2">
                    {challenge.description}
                  </p>

                  {/* Progress if exists - Hidden on mobile for cleaner UI */}
                  {challenge.progress !== undefined && (
                    <div className="mb-2 sm:mb-4 hidden sm:block">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-foreground-muted">Seu progresso</span>
                        <span className="font-medium text-foreground">{challenge.progress}%</span>
                      </div>
                      <div className="xp-bar">
                        <div
                          className="xp-bar-fill"
                          style={{ width: `${challenge.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2 sm:pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2 sm:gap-4">
                      <div className="flex items-center gap-1 text-foreground-subtle">
                        <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span className="text-[10px] sm:text-xs">{challenge.participants}</span>
                      </div>
                      <div className="flex items-center gap-1 text-foreground-subtle">
                        <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span className="text-[10px] sm:text-xs">{challenge.deadline}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2">
                      {challenge.badge && (
                        <Trophy className="h-3 w-3 sm:h-4 sm:w-4 text-secondary hidden sm:block" />
                      )}
                      <span className="text-xs sm:text-sm font-semibold text-primary">+{challenge.xpReward}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
