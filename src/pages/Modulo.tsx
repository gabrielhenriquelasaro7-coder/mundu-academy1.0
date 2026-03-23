import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import { 
  Clock, 
  Trophy, 
  Award,
  BookOpen,
  ArrowLeft,
  CheckCircle2,
  Play,
  Home,
  Route,
  Radio,
  Target
} from "lucide-react";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { SectionAccordion } from "@/components/conteudos/SectionAccordion";
import { LessonNotes } from "@/components/conteudos/LessonNotes";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

// Mock data - in real app would come from API/database
const moduleData = {
  id: "1",
  title: "Fundamentos de Marketing Digital",
  description: "Domine os conceitos essenciais do marketing digital e aprenda a aplicá-los no seu negócio para aumentar sua presença online.",
  thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60",
  totalLessons: 24,
  totalDuration: "8h 30min",
  xpTotal: 850,
  progress: 65,
  level: "Intermediário",
  certificate: true,
  sections: [
    {
      id: "1-1",
      title: "Introdução ao Marketing Digital",
      lessons: [
        { id: "1-1-1", title: "O que é Marketing Digital?", duration: "12:30", xp: 30, completed: true, hasQuiz: true, hasMaterials: true },
        { id: "1-1-2", title: "História e Evolução", duration: "15:00", xp: 35, completed: true, hasQuiz: false, hasMaterials: true },
        { id: "1-1-3", title: "Canais Digitais", duration: "18:45", xp: 40, completed: true, hasQuiz: true, hasMaterials: true },
        { id: "1-1-4", title: "Métricas Essenciais", duration: "20:00", xp: 45, completed: false, hasQuiz: true, hasMaterials: true },
      ]
    },
    {
      id: "1-2",
      title: "Estratégias de Conteúdo",
      lessons: [
        { id: "1-2-1", title: "Marketing de Conteúdo", duration: "22:00", xp: 50, completed: false, hasQuiz: true, hasMaterials: true },
        { id: "1-2-2", title: "SEO Básico", duration: "25:00", xp: 55, completed: false, hasQuiz: true, hasMaterials: true },
        { id: "1-2-3", title: "Redes Sociais", duration: "19:30", xp: 45, completed: false, hasQuiz: false, hasMaterials: true },
      ]
    },
    {
      id: "1-3",
      title: "Análise e Otimização",
      lessons: [
        { id: "1-3-1", title: "Google Analytics", duration: "28:00", xp: 60, completed: false, hasQuiz: true, hasMaterials: true },
        { id: "1-3-2", title: "Testes A/B", duration: "16:00", xp: 40, completed: false, hasQuiz: true, hasMaterials: false },
      ]
    }
  ]
};

function ModuloContent() {
  const { moduloId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();

  const completedLessons = moduleData.sections.reduce(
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

  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar />
      
      <div 
        className="flex-1 flex flex-col transition-all duration-300"
        style={{ marginLeft: sidebarWidth }}
      >
        <TopHeader />
        
        <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-20 md:pb-6">
          {/* Back Button */}
          <button 
            onClick={() => navigate("/conteudos")}
            className="flex items-center gap-2 text-foreground-muted hover:text-foreground mb-4 md:mb-6 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Voltar para Conteúdos</span>
            <span className="sm:hidden">Voltar</span>
          </button>

          {/* Module Header */}
          <div className="mb-6 md:mb-8">
            {/* Thumbnail & Info */}
            <div className="relative aspect-video md:aspect-[21/9] rounded-xl overflow-hidden mb-4 md:mb-6">
              <img
                src={moduleData.thumbnail}
                alt={moduleData.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Badges */}
              <div className="absolute top-2 md:top-4 left-2 md:left-4 flex items-center gap-2 md:gap-3 flex-wrap">
                <span className="px-2 md:px-4 py-1 md:py-2 rounded-lg text-xs md:text-sm font-semibold bg-emerald-500 text-white shadow-lg">
                  {moduleData.level}
                </span>
                {moduleData.progress > 0 && moduleData.progress < 100 && (
                  <span className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 md:py-2 rounded-lg bg-secondary text-secondary-foreground text-xs md:text-sm font-semibold shadow-lg">
                    <Play className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">Em Progresso</span>
                  </span>
                )}
                {moduleData.progress === 100 && (
                  <span className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 md:py-2 rounded-lg bg-primary text-primary-foreground text-xs md:text-sm font-semibold shadow-lg">
                    <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">Concluído</span>
                  </span>
                )}
              </div>

              {/* Title on Image */}
              <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 right-2 md:right-4">
                <h1 className="text-lg sm:text-xl md:text-3xl font-bold text-white mb-1 md:mb-2 line-clamp-2">{moduleData.title}</h1>
                <p className="text-white/80 text-xs sm:text-sm md:text-lg line-clamp-2 hidden sm:block">{moduleData.description}</p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 rounded-xl bg-card border border-border mb-4 md:mb-6 gap-3 sm:gap-0">
              <div className="flex items-center gap-3 sm:gap-4 md:gap-8 flex-wrap">
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  <span className="text-foreground text-xs md:text-sm">{moduleData.totalDuration}</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  <span className="text-foreground text-xs md:text-sm">{moduleData.totalLessons} aulas</span>
                </div>
                <div className="flex items-center gap-1.5 md:gap-2">
                  <Trophy className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                  <span className="text-primary font-medium text-xs md:text-sm">{moduleData.xpTotal} XP</span>
                </div>
                {moduleData.certificate && (
                  <div className="flex items-center gap-1.5 md:gap-2">
                    <Award className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                    <span className="text-primary text-xs md:text-sm">Certificado</span>
                  </div>
                )}
              </div>

              {/* Progress */}
              <div className="flex items-center gap-3 md:gap-4">
                <div className="text-right">
                  <p className="text-xs md:text-sm text-foreground-muted">{completedLessons}/{moduleData.totalLessons} aulas</p>
                  <p className="text-base md:text-lg font-bold text-primary">{moduleData.progress}%</p>
                </div>
                <div className="w-24 md:w-32 h-2 rounded-full bg-muted overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${moduleData.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Content Grid: Lessons + Notes */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4 md:gap-6">
              {/* Sections - Main Content */}
              <div className="space-y-3">
                <h2 className="text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4">Conteúdo do Módulo</h2>
                {moduleData.sections.map((section, index) => (
                  <SectionAccordion 
                    key={section.id} 
                    section={section}
                    sectionNumber={index + 1}
                  />
                ))}
              </div>

              {/* Notes Sidebar - Hidden on mobile, shown at bottom on tablet */}
              <div className="space-y-4 lg:block">
                <LessonNotes 
                  lessonId={moduloId || "1"}
                  lessonTitle={moduleData.title}
                  moduleTitle={moduleData.title}
                />
              </div>
            </div>
          </div>
        </main>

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
                <item.icon className="w-5 h-5" />
                <span className="text-[9px] font-medium truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="h-16 md:hidden" />
      </div>
    </div>
  );
}

export default function Modulo() {
  return (
    <SidebarProvider>
      <ModuloContent />
    </SidebarProvider>
  );
}
