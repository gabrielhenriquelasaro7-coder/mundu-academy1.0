import { motion } from "framer-motion";
import { 
  Code, 
  TrendingUp, 
  MessageSquare, 
  PenTool, 
  BarChart3, 
  Users,
  Sparkles,
  ChevronUp
} from "lucide-react";

interface Skill {
  name: string;
  level: number;
  maxLevel: number;
  xp: number;
  xpToNext: number;
  icon: React.ElementType;
  color: string;
  progressColor: string;
}

const skills: Skill[] = [
  { 
    name: "Growth Marketing", 
    level: 7, 
    maxLevel: 10, 
    xp: 2450, 
    xpToNext: 500,
    icon: TrendingUp, 
    color: "text-emerald-400", 
    progressColor: "bg-emerald-400" 
  },
  { 
    name: "Vendas B2B", 
    level: 5, 
    maxLevel: 10, 
    xp: 1800, 
    xpToNext: 700,
    icon: BarChart3, 
    color: "text-blue-400", 
    progressColor: "bg-blue-400" 
  },
  { 
    name: "Copywriting", 
    level: 6, 
    maxLevel: 10, 
    xp: 2100, 
    xpToNext: 400,
    icon: PenTool, 
    color: "text-purple-400", 
    progressColor: "bg-purple-400" 
  },
  { 
    name: "Liderança", 
    level: 4, 
    maxLevel: 10, 
    xp: 1200, 
    xpToNext: 800,
    icon: Users, 
    color: "text-amber-400", 
    progressColor: "bg-amber-400" 
  },
  { 
    name: "Negociação", 
    level: 5, 
    maxLevel: 10, 
    xp: 1650, 
    xpToNext: 550,
    icon: MessageSquare, 
    color: "text-pink-400", 
    progressColor: "bg-pink-400" 
  },
  { 
    name: "Product Management", 
    level: 3, 
    maxLevel: 10, 
    xp: 850, 
    xpToNext: 650,
    icon: Code, 
    color: "text-cyan-400", 
    progressColor: "bg-cyan-400" 
  },
];

export function SkillsSection() {
  const getProgressPercentage = (xp: number, xpToNext: number) => {
    return (xp / (xp + xpToNext)) * 100;
  };

  const getLevelLabel = (level: number): string => {
    if (level >= 9) return "Expert";
    if (level >= 7) return "Avançado";
    if (level >= 5) return "Intermediário";
    if (level >= 3) return "Básico";
    return "Iniciante";
  };

  return (
    <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-card/50 backdrop-blur-sm p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-6">
        <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
          Habilidades
        </h2>
        <span className="text-[10px] sm:text-xs text-foreground bg-secondary/15 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-medium">
          {skills.length} skills
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="p-2 sm:p-3 rounded-lg bg-background/60 border border-border/30">
              {/* Compact Header */}
              <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <div className={`h-6 w-6 sm:h-8 sm:w-8 rounded-md sm:rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 ${skill.color}`}>
                    <skill.icon className="h-3 w-3 sm:h-4 sm:w-4" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-medium text-foreground truncate">{skill.name}</span>
                </div>
                <span className={`text-[10px] sm:text-xs font-bold ${skill.color} flex-shrink-0`}>
                  {skill.level}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-1 sm:h-1.5 rounded-full bg-secondary/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${getProgressPercentage(skill.xp, skill.xpToNext)}%` }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.05 }}
                  className={`h-full rounded-full ${skill.progressColor}`}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <button className="w-full mt-3 sm:mt-4 py-1.5 sm:py-2 text-[10px] sm:text-xs text-secondary hover:bg-secondary/10 rounded-lg transition-colors font-medium">
        Ver todas
      </button>
    </section>
  );
}
