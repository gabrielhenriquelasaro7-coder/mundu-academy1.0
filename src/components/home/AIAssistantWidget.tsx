import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Brain, Lightbulb, BookOpen, Target, Route } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Recommendation {
  type: "content" | "challenge" | "trail";
  title: string;
  reason: string;
  xp: number;
  icon: React.ElementType;
}

const recommendations: Recommendation[] = [
  {
    type: "content",
    title: "Fundamentos de Copy",
    reason: "Baseado no seu interesse em Marketing",
    xp: 75,
    icon: BookOpen,
  },
  {
    type: "trail",
    title: "Trilha de Vendas B2B",
    reason: "Complementa seu progresso atual",
    xp: 400,
    icon: Route,
  },
  {
    type: "challenge",
    title: "Desafio de Pitch",
    reason: "Perfeito para seu nível",
    xp: 150,
    icon: Target,
  },
];

export function AIAssistantWidget() {
  return (
    <section className="py-4 sm:py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-secondary/30 bg-gradient-to-br from-secondary/10 via-background to-primary/5 p-4 sm:p-6 md:p-8"
      >
        {/* Background decoration - green themed */}
        <div className="absolute right-0 top-0 h-32 sm:h-64 w-32 sm:w-64 bg-gradient-radial from-secondary/10 via-transparent to-transparent opacity-60" />
        <div className="absolute -bottom-10 -left-10 h-24 sm:h-48 w-24 sm:w-48 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-60" />

        <div className="relative space-y-5 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
          {/* Left - AI Info */}
          <div>
            <div className="mb-3 sm:mb-5 flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 items-center justify-center rounded-lg sm:rounded-xl bg-secondary/20 border border-secondary/30 flex-shrink-0">
                <Brain className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-secondary" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground truncate">Salomão IA</h3>
                <p className="text-[11px] sm:text-xs md:text-sm text-secondary truncate">Seu mentor inteligente</p>
              </div>
            </div>

            <p className="mb-4 sm:mb-6 text-xs sm:text-sm md:text-base text-foreground-muted max-w-md leading-relaxed line-clamp-3 sm:line-clamp-none">
              Analisei seu progresso e comportamento na plataforma. Aqui estão recomendações
              personalizadas para maximizar seu aprendizado.
            </p>

            <Button className="gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full sm:w-auto text-xs sm:text-sm h-9 sm:h-10">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Conversar com Salomão
            </Button>
          </div>

          {/* Right - Recommendations */}
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-center gap-2 mb-2 sm:mb-4">
              <Lightbulb className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-secondary" />
              <span className="text-xs sm:text-sm font-medium text-foreground-muted">
                Recomendado para você
              </span>
            </div>

            {recommendations.map((rec, index) => {
              const IconComponent = rec.icon;
              
              return (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="group flex w-full items-center gap-2.5 sm:gap-4 rounded-lg sm:rounded-xl border border-secondary/20 bg-background/50 p-2.5 sm:p-4 text-left transition-all hover:border-secondary/50 hover:bg-secondary/5"
                >
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-md sm:rounded-lg bg-secondary/10 flex-shrink-0">
                    <IconComponent className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-medium text-foreground group-hover:text-secondary transition-colors truncate">
                      {rec.title}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-foreground-muted truncate">{rec.reason}</p>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                    <span className="text-xs sm:text-sm font-semibold text-primary">+{rec.xp}</span>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-foreground-subtle group-hover:text-secondary group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
