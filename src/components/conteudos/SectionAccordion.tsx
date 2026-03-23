import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { LessonItem } from "./LessonItem";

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

interface SectionAccordionProps {
  section: Section;
  sectionNumber: number;
}

export function SectionAccordion({ section, sectionNumber }: SectionAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const completedLessons = section.lessons.filter(l => l.completed).length;
  const totalLessons = section.lessons.length;
  const isCompleted = completedLessons === totalLessons;
  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <motion.div 
      className="rounded-lg bg-background-elevated border border-border overflow-hidden transition-all duration-200 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      {/* Section Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-primary/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-primary text-primary-foreground">
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              sectionNumber
            )}
          </div>
          <div className="text-left">
            <h4 className="font-medium text-foreground">{section.title}</h4>
            <p className="text-xs text-foreground-muted">
              {completedLessons}/{totalLessons} aulas • {progress}% concluído
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Mini Progress Bar */}
          <div className="hidden sm:block w-24 h-1.5 rounded-full bg-muted overflow-hidden">
            <div 
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-foreground-muted" />
          </motion.div>
        </div>
      </button>

      {/* Lessons List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-1">
              {section.lessons.map((lesson, index) => (
                <LessonItem 
                  key={lesson.id} 
                  lesson={lesson} 
                  lessonNumber={index + 1}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
