import { motion } from "framer-motion";
import { Sparkles, Calendar, Lightbulb, Target, Handshake, Radio, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Drop {
  id: string;
  type: "platform" | "creator" | "event" | "ai" | "challenge";
  title: string;
  icon: React.ElementType;
  viewed: boolean;
  isSpecial?: boolean;
}

const drops: Drop[] = [
  { id: "1", type: "ai", title: "Salomão IA", icon: Lightbulb, viewed: false, isSpecial: true },
  { id: "2", type: "platform", title: "Novidades", icon: Sparkles, viewed: false },
  { id: "3", type: "event", title: "Live Hoje", icon: Radio, viewed: false },
  { id: "4", type: "challenge", title: "Desafio", icon: Target, viewed: true },
  { id: "5", type: "platform", title: "Collab", icon: Handshake, viewed: true },
  { id: "6", type: "event", title: "Workshop", icon: Calendar, viewed: true },
  { id: "7", type: "platform", title: "Trending", icon: TrendingUp, viewed: true },
];

export function DropsStories() {
  return (
    <section className="pb-2 sm:pb-4">
      <div className="flex items-center gap-2 mb-3 sm:mb-5">
        <h2 className="text-xs sm:text-sm font-medium text-foreground-muted">
          Drops
        </h2>
        <span className="text-[10px] sm:text-xs text-secondary">• +5 XP cada</span>
      </div>

      <div className="flex gap-3 sm:gap-5 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        {drops.map((drop, index) => {
          const IconComponent = drop.icon;
          
          return (
            <motion.button
              key={drop.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group flex flex-col items-center gap-2.5 flex-shrink-0"
            >
              {/* Story Ring */}
              <div
                className={cn(
                  "p-[2px] rounded-full transition-all group-hover:scale-105",
                  drop.viewed 
                    ? "bg-border/50" 
                    : drop.isSpecial 
                    ? "bg-gradient-to-br from-secondary via-primary to-secondary" 
                    : "bg-gradient-to-br from-secondary to-primary"
                )}
              >
                <div className="h-[56px] w-[56px] sm:h-[68px] sm:w-[68px] rounded-full bg-background flex items-center justify-center border-2 border-background">
                  <div className={cn(
                    "h-11 w-11 sm:h-14 sm:w-14 rounded-full flex items-center justify-center",
                    drop.viewed ? "bg-muted" : "bg-secondary/10"
                  )}>
                    <IconComponent className={cn(
                      "h-5 w-5 sm:h-6 sm:w-6",
                      drop.viewed ? "text-foreground-subtle" : "text-secondary"
                    )} />
                  </div>
                </div>
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-[10px] sm:text-xs font-medium truncate max-w-[56px] sm:max-w-[72px] transition-colors",
                  drop.viewed ? "text-foreground-subtle" : "text-foreground"
                )}
              >
                {drop.title}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
