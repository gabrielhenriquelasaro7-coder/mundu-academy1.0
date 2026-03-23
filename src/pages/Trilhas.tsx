import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Home, BookOpen, Route, Radio, Target, 
  Clock, Award, Lock, CheckCircle2, ChevronRight,
  Filter, Sparkles, TrendingUp, Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { SalomaoPopup, SalomaoTrigger } from "@/components/home/SalomaoPopup";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

// Dados de exemplo - Trilhas
const trilhasData = [
  {
    id: "1",
    title: "Especialista em Marketing Digital",
    description: "Domine todas as habilidades necessárias para se tornar um profissional completo em marketing digital, desde fundamentos até estratégias avançadas.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    area: "Marketing",
    level: "Iniciante → Avançado",
    objective: "Carreira",
    totalModules: 6,
    totalDuration: "48h",
    xpTotal: 4800,
    progress: 45,
    hasCertificate: true,
    modules: [
      { id: "1", title: "Fundamentos de Marketing Digital", duration: "8h 30min", xp: 850, completed: true, locked: false },
      { id: "2", title: "Copywriting Avançado", duration: "6h 15min", xp: 720, completed: false, locked: false, inProgress: true },
      { id: "3", title: "Gestão de Tráfego Pago", duration: "12h", xp: 1200, completed: false, locked: false },
      { id: "4", title: "SEO e Conteúdo Orgânico", duration: "7h", xp: 800, completed: false, locked: true, prerequisite: "Copywriting Avançado" },
      { id: "5", title: "Analytics e Métricas", duration: "6h", xp: 650, completed: false, locked: true, prerequisite: "Gestão de Tráfego Pago" },
      { id: "6", title: "Estratégia Integrada", duration: "8h 15min", xp: 580, completed: false, locked: true, prerequisite: "Analytics e Métricas" },
    ]
  },
  {
    id: "2",
    title: "Líder de Vendas B2B",
    description: "Desenvolva competências para liderar equipes de vendas corporativas e fechar grandes contratos com empresas.",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    area: "Vendas",
    level: "Intermediário → Avançado",
    objective: "Habilidade",
    totalModules: 4,
    totalDuration: "32h",
    xpTotal: 3200,
    progress: 100,
    hasCertificate: true,
    modules: [
      { id: "1", title: "Vendas Consultivas B2B", duration: "7h 45min", xp: 900, completed: true, locked: false },
      { id: "2", title: "Negociação Avançada", duration: "8h", xp: 850, completed: true, locked: false },
      { id: "3", title: "Liderança e Gestão de Times", duration: "10h", xp: 1100, completed: true, locked: false },
      { id: "4", title: "Estratégias de Expansão", duration: "6h 15min", xp: 350, completed: true, locked: false },
    ]
  },
  {
    id: "3",
    title: "Product Manager",
    description: "Aprenda a gerenciar produtos digitais do zero, desde a descoberta até o lançamento e iteração contínua.",
    thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
    area: "Tecnologia",
    level: "Avançado",
    objective: "Certificação",
    totalModules: 5,
    totalDuration: "42h",
    xpTotal: 4200,
    progress: 0,
    hasCertificate: true,
    modules: [
      { id: "1", title: "Product Management", duration: "14h", xp: 1400, completed: false, locked: false },
      { id: "2", title: "Discovery e Validação", duration: "8h", xp: 800, completed: false, locked: true, prerequisite: "Product Management" },
      { id: "3", title: "Métricas de Produto", duration: "6h", xp: 600, completed: false, locked: true, prerequisite: "Discovery e Validação" },
      { id: "4", title: "Roadmap e Priorização", duration: "7h", xp: 700, completed: false, locked: true, prerequisite: "Métricas de Produto" },
      { id: "5", title: "Growth e Escala", duration: "7h", xp: 700, completed: false, locked: true, prerequisite: "Roadmap e Priorização" },
    ]
  },
  {
    id: "4",
    title: "Finanças para Empreendedores",
    description: "Domine conceitos financeiros essenciais para tomar decisões estratégicas no seu negócio.",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    area: "Finanças",
    level: "Iniciante",
    objective: "Habilidade",
    totalModules: 3,
    totalDuration: "18h",
    xpTotal: 1800,
    progress: 25,
    hasCertificate: true,
    modules: [
      { id: "1", title: "Fundamentos Financeiros", duration: "6h", xp: 600, completed: true, locked: false },
      { id: "2", title: "Fluxo de Caixa", duration: "6h", xp: 600, completed: false, locked: false, inProgress: true },
      { id: "3", title: "Investimentos e Captação", duration: "6h", xp: 600, completed: false, locked: true, prerequisite: "Fluxo de Caixa" },
    ]
  },
];

type FilterArea = "all" | "Marketing" | "Vendas" | "Tecnologia" | "Finanças";
type FilterLevel = "all" | "Iniciante" | "Intermediário" | "Avançado";
type FilterObjective = "all" | "Carreira" | "Habilidade" | "Certificação";

function TrilhasContent() {
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();
  const [salomaoOpen, setSalomaoOpen] = useState(false);
  const [filterArea, setFilterArea] = useState<FilterArea>("all");
  const [filterLevel, setFilterLevel] = useState<FilterLevel>("all");
  const [filterObjective, setFilterObjective] = useState<FilterObjective>("all");
  const [expandedTrilha, setExpandedTrilha] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleModuleClick = (moduleId: string, isLocked: boolean) => {
    if (!isLocked) {
      navigate(`/modulo/${moduleId}`);
    }
  };

  const filteredTrilhas = trilhasData.filter(trilha => {
    if (filterArea !== "all" && trilha.area !== filterArea) return false;
    if (filterLevel !== "all" && !trilha.level.includes(filterLevel)) return false;
    if (filterObjective !== "all" && trilha.objective !== filterObjective) return false;
    return true;
  });

  const getLevelColor = (level: string) => {
    if (level.includes("Iniciante")) return "bg-emerald-500 text-white";
    if (level.includes("Intermediário")) return "bg-warning text-warning-foreground";
    if (level.includes("Avançado")) return "bg-destructive text-destructive-foreground";
    return "bg-muted text-muted-foreground";
  };

  const getObjectiveIcon = (objective: string) => {
    switch (objective) {
      case "Carreira": return <Briefcase className="w-3.5 h-3.5" />;
      case "Habilidade": return <Sparkles className="w-3.5 h-3.5" />;
      case "Certificação": return <Award className="w-3.5 h-3.5" />;
      default: return <TrendingUp className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <SalomaoPopup isOpen={salomaoOpen} onClose={() => setSalomaoOpen(false)} />
      <SalomaoTrigger onClick={() => setSalomaoOpen(!salomaoOpen)} />

      <div 
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopHeader />

        <main className="px-4 md:px-8 py-6 space-y-6 pb-20 md:pb-6">
          {/* Header da Página */}
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Trilhas de Aprendizado
            </h1>
            <p className="text-foreground-muted">
              Siga trilhas completas para dominar habilidades e conquistar certificações
            </p>
          </div>

          {/* Filtros */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-foreground-muted">
              <Filter className="w-4 h-4" />
              <span>Filtrar por:</span>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {/* Área */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-foreground-subtle uppercase tracking-wider self-center mr-1">Área:</span>
                {["all", "Marketing", "Vendas", "Tecnologia", "Finanças"].map((area) => (
                  <button
                    key={area}
                    onClick={() => setFilterArea(area as FilterArea)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                      filterArea === area
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border hover:border-primary/50 text-foreground-muted hover:text-foreground"
                    )}
                  >
                    {area === "all" ? "Todas" : area}
                  </button>
                ))}
              </div>

              {/* Nível */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-foreground-subtle uppercase tracking-wider self-center mr-1">Nível:</span>
                {["all", "Iniciante", "Intermediário", "Avançado"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setFilterLevel(level as FilterLevel)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                      filterLevel === level
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border hover:border-primary/50 text-foreground-muted hover:text-foreground"
                    )}
                  >
                    {level === "all" ? "Todos" : level}
                  </button>
                ))}
              </div>

              {/* Objetivo */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-foreground-subtle uppercase tracking-wider self-center mr-1">Objetivo:</span>
                {["all", "Carreira", "Habilidade", "Certificação"].map((obj) => (
                  <button
                    key={obj}
                    onClick={() => setFilterObjective(obj as FilterObjective)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                      filterObjective === obj
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border hover:border-primary/50 text-foreground-muted hover:text-foreground"
                    )}
                  >
                    {obj === "all" ? "Todos" : obj}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lista de Trilhas */}
          <div className="space-y-6">
            {filteredTrilhas.map((trilha) => (
              <div 
                key={trilha.id}
                className="bg-card border border-card-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-300"
              >
                {/* Header da Trilha */}
                <div className="flex flex-col lg:flex-row">
                  {/* Thumbnail */}
                  <div className="relative w-full lg:w-72 h-48 lg:h-auto flex-shrink-0">
                    <img 
                      src={trilha.thumbnail} 
                      alt={trilha.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Badges sobre a imagem */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className={cn("px-2.5 py-1 rounded-md text-xs font-semibold shadow-lg", getLevelColor(trilha.level))}>
                        {trilha.level}
                      </span>
                    </div>

                    {/* Certificado badge */}
                    {trilha.hasCertificate && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent text-accent-foreground text-xs font-semibold shadow-lg">
                        <Award className="w-3.5 h-3.5" />
                        Certificado
                      </div>
                    )}
                  </div>

                  {/* Info da Trilha */}
                  <div className="flex-1 p-5 lg:p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {trilha.area}
                        </Badge>
                        <Badge variant="outline" className="text-xs flex items-center gap-1">
                          {getObjectiveIcon(trilha.objective)}
                          {trilha.objective}
                        </Badge>
                      </div>
                      
                      <h2 className="text-xl font-bold text-foreground">{trilha.title}</h2>
                      <p className="text-sm text-foreground-muted line-clamp-2">{trilha.description}</p>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5 text-foreground-muted">
                        <BookOpen className="w-4 h-4" />
                        <span>{trilha.totalModules} módulos</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-foreground-muted">
                        <Clock className="w-4 h-4" />
                        <span>{trilha.totalDuration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-primary font-medium">
                        <Sparkles className="w-4 h-4" />
                        <span>{trilha.xpTotal.toLocaleString()} XP</span>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground-muted">Progresso da trilha</span>
                        <span className={cn(
                          "font-semibold",
                          trilha.progress === 100 ? "text-primary" : "text-foreground"
                        )}>
                          {trilha.progress === 100 ? (
                            <span className="flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" />
                              Concluída
                            </span>
                          ) : (
                            `${trilha.progress}%`
                          )}
                        </span>
                      </div>
                      <Progress value={trilha.progress} className="h-2" />
                    </div>

                    {/* Expand/Collapse Button */}
                    <button
                      onClick={() => setExpandedTrilha(expandedTrilha === trilha.id ? null : trilha.id)}
                      className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      <span>{expandedTrilha === trilha.id ? "Ocultar módulos" : "Ver roadmap completo"}</span>
                      <ChevronRight className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        expandedTrilha === trilha.id && "rotate-90"
                      )} />
                    </button>
                  </div>
                </div>

                {/* Roadmap Expandido */}
                {expandedTrilha === trilha.id && (
                  <div className="border-t border-border bg-background/50 p-5 lg:p-6">
                    <div className="relative">
                      {/* Linha de conexão vertical */}
                      <div className="absolute left-5 top-8 bottom-8 w-0.5 bg-border" />
                      
                      <div className="space-y-4">
                        {trilha.modules.map((module, index) => (
                          <div 
                            key={module.id}
                            className={cn(
                              "relative flex items-start gap-4 pl-12",
                              module.locked && "opacity-60"
                            )}
                          >
                            {/* Node do Roadmap */}
                            <div className={cn(
                              "absolute left-3 w-5 h-5 rounded-full border-2 flex items-center justify-center",
                              module.completed 
                                ? "bg-primary border-primary" 
                                : module.inProgress 
                                  ? "bg-background border-primary animate-pulse" 
                                  : module.locked 
                                    ? "bg-muted border-border" 
                                    : "bg-background border-foreground-muted"
                            )}>
                              {module.completed && <CheckCircle2 className="w-3 h-3 text-primary-foreground" />}
                              {module.locked && <Lock className="w-2.5 h-2.5 text-foreground-muted" />}
                            </div>

                            {/* Card do Módulo */}
                            <div 
                              onClick={() => handleModuleClick(module.id, module.locked)}
                              className={cn(
                                "flex-1 p-4 rounded-lg border transition-all",
                                module.completed 
                                  ? "bg-primary/5 border-primary/30 cursor-pointer hover:bg-primary/10" 
                                  : module.inProgress 
                                    ? "bg-card border-primary/50 shadow-md cursor-pointer hover:shadow-lg" 
                                    : module.locked
                                      ? "bg-card border-border cursor-not-allowed"
                                      : "bg-card border-border hover:border-primary/30 cursor-pointer"
                              )}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-medium text-foreground-muted">
                                      Módulo {index + 1}
                                    </span>
                                    {module.inProgress && (
                                      <Badge className="text-[10px] py-0 px-1.5 bg-primary/20 text-primary border-0">
                                        Em andamento
                                      </Badge>
                                    )}
                                    {module.locked && module.prerequisite && (
                                      <span className="text-[10px] text-foreground-subtle flex items-center gap-1">
                                        <Lock className="w-3 h-3" />
                                        Requer: {module.prerequisite}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="font-semibold text-foreground">{module.title}</h4>
                                </div>
                                
                                <div className="flex items-center gap-3 text-xs text-foreground-muted">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    {module.duration}
                                  </span>
                                  <span className="flex items-center gap-1 text-primary font-medium">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    {module.xp} XP
                                  </span>
                                  {!module.locked && (
                                    <ChevronRight className="w-4 h-4 text-foreground-muted" />
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredTrilhas.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Route className="w-16 h-16 text-foreground-muted mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Nenhuma trilha encontrada
              </h3>
              <p className="text-foreground-muted">
                Tente ajustar os filtros para ver mais trilhas
              </p>
            </div>
          )}

          <div className="h-12" />
        </main>
      </div>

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
  );
}

export default function Trilhas() {
  return (
    <SidebarProvider>
      <TrilhasContent />
    </SidebarProvider>
  );
}
