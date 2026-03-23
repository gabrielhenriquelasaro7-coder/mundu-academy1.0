import { motion } from "framer-motion";
import { 
  Play, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  FileText, 
  HelpCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  xp: number;
  completed: boolean;
  hasQuiz: boolean;
  hasMaterials: boolean;
}

interface LessonItemProps {
  lesson: Lesson;
  lessonNumber: number;
}

export function LessonItem({ lesson, lessonNumber }: LessonItemProps) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200",
        lesson.completed 
          ? "bg-primary/5 hover:bg-primary/10" 
          : "hover:bg-card-hover"
      )}
    >
      {/* Status Icon */}
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
        lesson.completed 
          ? "bg-primary text-primary-foreground" 
          : "bg-muted text-foreground-muted"
      )}>
        {lesson.completed ? (
          <CheckCircle2 className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4" />
        )}
      </div>

      {/* Lesson Info */}
      <div className="flex-1 min-w-0">
        <h5 className={cn(
          "font-medium text-sm truncate",
          lesson.completed ? "text-foreground" : "text-foreground"
        )}>
          {lessonNumber}. {lesson.title}
        </h5>
        <div className="flex items-center gap-3 mt-1">
          <span className="flex items-center gap-1 text-xs text-foreground-muted">
            <Clock className="w-3 h-3" />
            {lesson.duration}
          </span>
          <span className="flex items-center gap-1 text-xs text-primary font-medium">
            <Trophy className="w-3 h-3" />
            +{lesson.xp} XP
          </span>
        </div>
      </div>

      {/* Features Badges */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {lesson.hasMaterials && (
          <div className="p-1.5 rounded-md bg-secondary/10 text-secondary" title="Materiais extras">
            <FileText className="w-3.5 h-3.5" />
          </div>
        )}
        {lesson.hasQuiz && (
          <div className="p-1.5 rounded-md bg-accent/10 text-accent" title="Quiz disponível">
            <HelpCircle className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
