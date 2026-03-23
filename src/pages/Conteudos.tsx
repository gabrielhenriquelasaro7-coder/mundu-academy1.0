import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Route, Radio, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { ModuleCard } from "@/components/conteudos/ModuleCard";
import { SalomaoPopup, SalomaoTrigger } from "@/components/home/SalomaoPopup";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

// Dados de exemplo - Módulos com Seções e Aulas
const modulesData = [
  {
    id: "1",
    title: "Fundamentos de Marketing Digital",
    description: "Domine os conceitos essenciais do marketing digital moderno",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    totalLessons: 24,
    totalDuration: "8h 30min",
    xpTotal: 850,
    progress: 65,
    level: "Iniciante",
    certificate: true,
    sections: [
      {
        id: "1-1",
        title: "Introdução ao Marketing Digital",
        lessons: [
          { id: "1-1-1", title: "O que é Marketing Digital?", duration: "12:30", xp: 30, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "1-1-2", title: "Evolução do Marketing", duration: "15:00", xp: 35, completed: true, hasQuiz: false, hasMaterials: true },
          { id: "1-1-3", title: "Pilares do Marketing Digital", duration: "20:00", xp: 40, completed: true, hasQuiz: true, hasMaterials: false },
        ]
      },
      {
        id: "1-2",
        title: "Estratégias de Conteúdo",
        lessons: [
          { id: "1-2-1", title: "Criando Conteúdo de Valor", duration: "18:00", xp: 40, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "1-2-2", title: "Calendário Editorial", duration: "14:30", xp: 35, completed: false, hasQuiz: false, hasMaterials: true },
          { id: "1-2-3", title: "Formatos de Conteúdo", duration: "22:00", xp: 45, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      },
      {
        id: "1-3",
        title: "Métricas e Analytics",
        lessons: [
          { id: "1-3-1", title: "KPIs Essenciais", duration: "16:00", xp: 40, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "1-3-2", title: "Google Analytics", duration: "25:00", xp: 50, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      }
    ]
  },
  {
    id: "2",
    title: "Copywriting Avançado",
    description: "Técnicas avançadas de escrita persuasiva para conversão",
    thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
    totalLessons: 18,
    totalDuration: "6h 15min",
    xpTotal: 720,
    progress: 30,
    level: "Intermediário",
    certificate: true,
    sections: [
      {
        id: "2-1",
        title: "Fundamentos da Persuasão",
        lessons: [
          { id: "2-1-1", title: "Gatilhos Mentais", duration: "20:00", xp: 45, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "2-1-2", title: "Estrutura AIDA", duration: "18:00", xp: 40, completed: true, hasQuiz: true, hasMaterials: false },
          { id: "2-1-3", title: "Headlines Magnéticas", duration: "22:00", xp: 50, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      },
      {
        id: "2-2",
        title: "Copy para Vendas",
        lessons: [
          { id: "2-2-1", title: "Landing Pages", duration: "25:00", xp: 55, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "2-2-2", title: "E-mails de Vendas", duration: "20:00", xp: 45, completed: false, hasQuiz: false, hasMaterials: true },
        ]
      }
    ]
  },
  {
    id: "3",
    title: "Gestão de Tráfego Pago",
    description: "Aprenda a criar e otimizar campanhas de anúncios",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    totalLessons: 32,
    totalDuration: "12h",
    xpTotal: 1200,
    progress: 0,
    level: "Avançado",
    certificate: true,
    sections: [
      {
        id: "3-1",
        title: "Facebook Ads",
        lessons: [
          { id: "3-1-1", title: "Estrutura de Campanhas", duration: "30:00", xp: 60, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "3-1-2", title: "Públicos e Segmentação", duration: "28:00", xp: 55, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "3-1-3", title: "Pixel do Facebook", duration: "25:00", xp: 50, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "3-1-4", title: "Otimização de Campanhas", duration: "35:00", xp: 70, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      },
      {
        id: "3-2",
        title: "Google Ads",
        lessons: [
          { id: "3-2-1", title: "Rede de Pesquisa", duration: "32:00", xp: 65, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "3-2-2", title: "Rede de Display", duration: "28:00", xp: 55, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      }
    ]
  },
  {
    id: "4",
    title: "Vendas Consultivas B2B",
    description: "Domine técnicas de vendas para negócios corporativos",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    totalLessons: 20,
    totalDuration: "7h 45min",
    xpTotal: 900,
    progress: 100,
    level: "Intermediário",
    certificate: true,
    sections: [
      {
        id: "4-1",
        title: "Prospecção Ativa",
        lessons: [
          { id: "4-1-1", title: "ICP e Buyer Persona", duration: "20:00", xp: 45, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "4-1-2", title: "Outbound Marketing", duration: "22:00", xp: 50, completed: true, hasQuiz: true, hasMaterials: true },
        ]
      },
      {
        id: "4-2",
        title: "Negociação",
        lessons: [
          { id: "4-2-1", title: "Técnicas de Negociação", duration: "25:00", xp: 55, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "4-2-2", title: "Fechamento de Vendas", duration: "30:00", xp: 60, completed: true, hasQuiz: true, hasMaterials: true },
        ]
      }
    ]
  },
  {
    id: "5",
    title: "Liderança e Gestão de Times",
    description: "Desenvolva habilidades de liderança para alta performance",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    totalLessons: 28,
    totalDuration: "10h",
    xpTotal: 1100,
    progress: 15,
    level: "Avançado",
    certificate: true,
    sections: [
      {
        id: "5-1",
        title: "Fundamentos de Liderança",
        lessons: [
          { id: "5-1-1", title: "Tipos de Liderança", duration: "18:00", xp: 40, completed: true, hasQuiz: true, hasMaterials: true },
          { id: "5-1-2", title: "Comunicação Assertiva", duration: "22:00", xp: 50, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      }
    ]
  },
  {
    id: "6",
    title: "Product Management",
    description: "Aprenda a gerenciar produtos digitais de sucesso",
    thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
    totalLessons: 36,
    totalDuration: "14h",
    xpTotal: 1400,
    progress: 0,
    level: "Avançado",
    certificate: true,
    sections: [
      {
        id: "6-1",
        title: "Descoberta de Produto",
        lessons: [
          { id: "6-1-1", title: "Jobs to Be Done", duration: "25:00", xp: 55, completed: false, hasQuiz: true, hasMaterials: true },
          { id: "6-1-2", title: "Pesquisa com Usuários", duration: "30:00", xp: 60, completed: false, hasQuiz: true, hasMaterials: true },
        ]
      }
    ]
  }
];

function ConteudosContent() {
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();
  const [salomaoOpen, setSalomaoOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "in-progress" | "completed" | "not-started">("all");

  const filteredModules = modulesData.filter(module => {
    if (filter === "all") return true;
    if (filter === "in-progress") return module.progress > 0 && module.progress < 100;
    if (filter === "completed") return module.progress === 100;
    if (filter === "not-started") return module.progress === 0;
    return true;
  });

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
              Conteúdos
            </h1>
            <p className="text-foreground-muted">
              Explore nossos módulos e evolua suas habilidades
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: "all", label: "Todos" },
              { key: "in-progress", label: "Em Progresso" },
              { key: "completed", label: "Concluídos" },
              { key: "not-started", label: "Não Iniciados" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as typeof filter)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  filter === f.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border hover:border-primary/50 text-foreground-muted hover:text-foreground"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid de Módulos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>

          {filteredModules.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <BookOpen className="w-16 h-16 text-foreground-muted mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Nenhum módulo encontrado
              </h3>
              <p className="text-foreground-muted">
                Tente ajustar os filtros para ver mais conteúdos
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

export default function Conteudos() {
  return (
    <SidebarProvider>
      <ConteudosContent />
    </SidebarProvider>
  );
}
