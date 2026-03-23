import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, Route, Radio, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { DropsStories } from "@/components/home/DropsStories";
import { HeroSection } from "@/components/home/HeroSection";
import { ContentCarousel } from "@/components/home/ContentCarousel";
import { ChallengesSection } from "@/components/home/ChallengesSection";
import { AIAssistantWidget } from "@/components/home/AIAssistantWidget";
import { SalomaoPopup, SalomaoTrigger } from "@/components/home/SalomaoPopup";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

// Sample data for carousels
const continueWatching = [
  {
    id: "1",
    title: "Fundamentos de Growth Marketing",
    subtitle: "Thiago Nigro • Módulo 3",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    duration: "45:30",
    xp: 50,
    progress: 65,
    type: "course" as const,
  },
  {
    id: "2",
    title: "Copywriting que Converte",
    subtitle: "Ana Lima • Aula 7",
    thumbnail: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
    duration: "32:15",
    xp: 40,
    progress: 30,
    type: "course" as const,
  },
  {
    id: "3",
    title: "Estratégias de Precificação",
    subtitle: "Pedro Mendes • Aula 2",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80",
    duration: "28:00",
    xp: 35,
    progress: 80,
    type: "masterclass" as const,
  },
];

const recommendedContent = [
  {
    id: "4",
    title: "Sales Machine: Vendas Previsíveis",
    subtitle: "Masterclass com Aaron Ross",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    duration: "2h 15min",
    xp: 200,
    type: "masterclass" as const,
    participants: 1240,
  },
  {
    id: "5",
    title: "Liderança na Prática",
    subtitle: "Curso completo • 8 módulos",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    duration: "6h",
    xp: 450,
    type: "course" as const,
    participants: 890,
  },
  {
    id: "6",
    title: "Branding Pessoal",
    subtitle: "Construa sua marca",
    thumbnail: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=600&q=80",
    duration: "3h 30min",
    xp: 280,
    type: "course" as const,
    participants: 2100,
  },
  {
    id: "7",
    title: "Negociação Avançada",
    subtitle: "Técnicas de persuasão",
    thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    duration: "1h 45min",
    xp: 150,
    type: "masterclass" as const,
    participants: 567,
  },
];

const collabs = [
  {
    id: "8",
    title: "G4 Educação x MUNDU",
    subtitle: "Gestão de Alta Performance",
    thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    duration: "4h",
    xp: 600,
    type: "collab" as const,
    badge: "Exclusivo",
    participants: 3200,
  },
  {
    id: "9",
    title: "StartSe Partnership",
    subtitle: "Inovação e Tecnologia",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    duration: "3h 20min",
    xp: 500,
    type: "collab" as const,
    badge: "Novo",
    participants: 1890,
  },
  {
    id: "10",
    title: "Endeavor Brasil",
    subtitle: "Escala e Crescimento",
    thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    duration: "5h",
    xp: 750,
    type: "collab" as const,
    badge: "Premium",
    participants: 4500,
  },
];

const communityCases = [
  {
    id: "11",
    title: "Como cresci 300% em 6 meses",
    subtitle: "por Lucas Ferreira • Case aprovado",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    xp: 100,
    type: "case" as const,
    badge: "Case Oficial",
    participants: 456,
  },
  {
    id: "12",
    title: "Estratégia de Comunidade",
    subtitle: "por Marina Costa • Case aprovado",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    xp: 100,
    type: "case" as const,
    badge: "Case Oficial",
    participants: 312,
  },
  {
    id: "13",
    title: "Automação de Vendas B2B",
    subtitle: "por Rafael Santos • Case aprovado",
    thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
    xp: 100,
    type: "case" as const,
    badge: "Destaque",
    participants: 678,
  },
];

function IndexContent() {
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();
  const [salomaoOpen, setSalomaoOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AppSidebar />

      {/* Salomão IA Popup */}
      <SalomaoPopup isOpen={salomaoOpen} onClose={() => setSalomaoOpen(false)} />
      <SalomaoTrigger onClick={() => setSalomaoOpen(!salomaoOpen)} />

      {/* Main Content Area - Responsivo */}
      <div 
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopHeader />

        <main className="px-4 md:px-8 py-4 md:py-6 space-y-4 md:space-y-8 pb-20 md:pb-6">
          <DropsStories />
          <HeroSection />

          <ContentCarousel
            title="Continue Assistindo"
            subtitle="Retome de onde parou"
            items={continueWatching}
          />

          <ContentCarousel
            title="Recomendado para Você"
            subtitle="Baseado no seu perfil e interesses"
            items={recommendedContent}
          />

          <ChallengesSection />

          <ContentCarousel
            title="Collabs da Semana"
            subtitle="Conteúdos exclusivos com parceiros estratégicos"
            items={collabs}
          />

          <AIAssistantWidget />

          <ContentCarousel
            title="Cases da Comunidade"
            subtitle="Aprenda com quem está fazendo acontecer"
            items={communityCases}
          />

          {/* Footer spacing */}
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
                isActive
                  ? "text-primary"
                  : "text-foreground-muted"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[9px] font-medium truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom padding for mobile nav */}
      <div className="h-16 md:hidden" />
    </div>
  );
}

export default function Index() {
  return (
    <SidebarProvider>
      <IndexContent />
    </SidebarProvider>
  );
}
