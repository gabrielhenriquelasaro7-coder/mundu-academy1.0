import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, 
  Clock, 
  Trophy, 
  Award, 
  BookOpen,
  CheckCircle2,
  Lock,
  Play
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionAccordion } from "./SectionAccordion";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  xp: number;
  completed: boolean;
  hasQuiz: boolean;
  hasMaterials: boolean;
}

interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Module {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  totalLessons: number;
  totalDuration: string;
  xpTotal: number;
  progress: number;
  level: string;
  certificate: boolean;
  sections: Section[];
}

interface ModuleCardProps {
  module: Module;
}

export function ModuleCard({ module }: ModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const completedLessons = module.sections.reduce(
    (acc, section) => acc + section.lessons.filter(l => l.completed).length,
    0
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "bg-primary/20 text-primary";
      case "Intermediário":
        return "bg-warning/20 text-warning";
      case "Avançado":
        return "bg-accent/20 text-accent";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusBadge = () => {
    if (module.progress === 100) {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
          <CheckCircle2 className="w-3 h-3" />
          Concluído
        </span>
      );
    }
    if (module.progress > 0) {
      return (
        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
          <Play className="w-3 h-3" />
          Em Progresso
        </span>
      );
    }
    return null;
  };

  return (
    <motion.div
      layout
      className={cn(
        "card-content overflow-hidden transition-all duration-300",
        isExpanded && "col-span-1 md:col-span-2 lg:col-span-3"
      )}
    >
      {/* Card Header - Thumbnail e Info */}
      <div 
        className="cursor-pointer"
        onClick={() => navigate(`/modulo/${module.id}`)}
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={module.thumbnail}
            alt={module.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Badges no topo */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className={cn("px-2 py-1 rounded-md text-xs font-medium", getLevelColor(module.level))}>
              {module.level}
            </span>
            {getStatusBadge()}
          </div>

          {/* Info no bottom da imagem */}
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-lg font-bold text-white mb-1 line-clamp-2">
              {module.title}
            </h3>
            <p className="text-sm text-white/70 line-clamp-1">
              {module.description}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="p-4 space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-muted">
                {completedLessons}/{module.totalLessons} aulas
              </span>
              <span className="font-medium text-foreground">{module.progress}%</span>
            </div>
            <div className="xp-bar">
              <div 
                className="xp-bar-fill" 
                style={{ width: `${module.progress}%` }} 
              />
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-foreground-muted">
                <Clock className="w-4 h-4" />
                {module.totalDuration}
              </span>
              <span className="flex items-center gap-1.5 text-foreground-muted">
                <BookOpen className="w-4 h-4" />
                {module.sections.length} seções
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-primary font-medium">
                <Trophy className="w-4 h-4" />
                {module.xpTotal} XP
              </span>
              {module.certificate && (
                <Award className="w-4 h-4 text-accent" />
              )}
            </div>
          </div>

          {/* Expand Button */}
          <button 
            className="w-full flex items-center justify-center gap-2 py-2 text-sm font-medium text-foreground-muted hover:text-foreground transition-colors"
          >
            <span>{isExpanded ? "Recolher" : "Ver Conteúdo"}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        </div>
      </div>

      {/* Expanded Content - Sections Accordion */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-border"
          >
            <div className="p-4 space-y-2">
              {module.sections.map((section, index) => (
                <SectionAccordion 
                  key={section.id} 
                  section={section}
                  sectionNumber={index + 1}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
