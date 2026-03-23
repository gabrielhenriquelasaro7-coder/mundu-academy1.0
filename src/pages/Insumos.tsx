import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Download, 
  Heart, 
  Eye,
  FileText,
  Link2,
  Sparkles,
  FolderOpen,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Share2,
  Bookmark,
  Plus,
  Star,
  Flame,
  Crown,
  LayoutGrid,
  List,
  Copy,
  Check,
  FolderPlus
} from "lucide-react";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { CollectionsBar, AddToCollectionButton, Collection } from "@/components/insumos/CollectionsSystem";

type InsumoType = "material" | "ferramenta" | "template";
type InsumoFormat = "pdf" | "planilha" | "imagem" | "video" | "link" | "prompt";

interface Insumo {
  id: string;
  title: string;
  description: string;
  type: InsumoType;
  format: InsumoFormat;
  category: string;
  tags: string[];
  downloadUrl?: string;
  externalUrl?: string;
  thumbnail?: string;
  isFavorite: boolean;
  author: string;
  authorAvatar: string;
  downloads: number;
  views: number;
  rating: number;
  userRating?: number;
  createdAt: string;
  isNew?: boolean;
  isTrending?: boolean;
  isPremium?: boolean;
}

const categories = [
  { id: "all", label: "Todos" },
  { id: "marketing", label: "Marketing" },
  { id: "vendas", label: "Vendas" },
  { id: "produto", label: "Produto" },
  { id: "financas", label: "Finanças" },
  { id: "design", label: "Design" },
  { id: "ia", label: "IA & Automação" },
];

const formatLabels: Record<InsumoFormat, string> = {
  pdf: "PDF",
  planilha: "Planilha",
  imagem: "Imagem",
  video: "Vídeo",
  link: "Link",
  prompt: "Prompt",
};

const mockInsumos: Insumo[] = [
  {
    id: "1",
    title: "Checklist de Lançamento de Produto",
    description: "Template completo com todas as etapas para um lançamento de sucesso",
    type: "material",
    format: "pdf",
    category: "produto",
    tags: ["lançamento", "checklist", "produto"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    isFavorite: false,
    author: "Thiago Nigro",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    downloads: 2340,
    views: 8920,
    rating: 4.8,
    createdAt: "2024-01-15",
    isTrending: true,
  },
  {
    id: "2",
    title: "Planilha de Controle Financeiro",
    description: "Modelo para gestão de fluxo de caixa e projeções",
    type: "material",
    format: "planilha",
    category: "financas",
    tags: ["finanças", "controle", "fluxo"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80",
    isFavorite: true,
    author: "Ana Lima",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    downloads: 5680,
    views: 15200,
    rating: 4.9,
    createdAt: "2024-01-10",
    isPremium: true,
  },
  {
    id: "3",
    title: "Gerador de Títulos para Ads",
    description: "Prompt otimizado para criar títulos que convertem",
    type: "template",
    format: "prompt",
    category: "marketing",
    tags: ["ads", "copywriting", "IA"],
    isFavorite: false,
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80",
    author: "Pedro Mendes",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    downloads: 1890,
    views: 6340,
    rating: 4.7,
    createdAt: "2024-01-18",
    isNew: true,
  },
  {
    id: "4",
    title: "Canva Pro",
    description: "Ferramenta de design para criar materiais visuais",
    type: "ferramenta",
    format: "link",
    category: "design",
    tags: ["design", "visual", "criação"],
    externalUrl: "https://canva.com",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80",
    isFavorite: true,
    author: "MUNDU",
    authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    downloads: 0,
    views: 12500,
    rating: 4.9,
    createdAt: "2024-01-05",
    isTrending: true,
  },
  {
    id: "5",
    title: "Script de Cold Call B2B",
    description: "Roteiro para ligações de prospecção corporativa",
    type: "template",
    format: "pdf",
    category: "vendas",
    tags: ["vendas", "prospecção", "B2B"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
    isFavorite: false,
    author: "Carlos Oliveira",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    downloads: 3450,
    views: 9800,
    rating: 4.6,
    createdAt: "2024-01-12",
  },
  {
    id: "6",
    title: "Template Notion - Gestão de Projetos",
    description: "Template para gerenciar projetos e tarefas",
    type: "ferramenta",
    format: "link",
    category: "produto",
    tags: ["produtividade", "notion", "projetos"],
    externalUrl: "https://notion.so",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&q=80",
    isFavorite: false,
    author: "Marina Santos",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    downloads: 0,
    views: 8900,
    rating: 4.8,
    createdAt: "2024-01-08",
    isNew: true,
  },
  {
    id: "7",
    title: "Calculadora CAC e LTV",
    description: "Planilha para métricas de marketing",
    type: "material",
    format: "planilha",
    category: "marketing",
    tags: ["métricas", "CAC", "LTV"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    isFavorite: false,
    author: "Rafael Costa",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80",
    downloads: 4230,
    views: 11200,
    rating: 4.7,
    createdAt: "2024-01-14",
    isPremium: true,
  },
  {
    id: "8",
    title: "Prompt Análise de Concorrência",
    description: "Template de IA para mapear concorrentes",
    type: "template",
    format: "prompt",
    category: "marketing",
    tags: ["concorrência", "análise", "IA"],
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
    isFavorite: true,
    author: "Julia Ferreira",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    downloads: 2100,
    views: 7600,
    rating: 4.5,
    createdAt: "2024-01-17",
    isTrending: true,
  },
  {
    id: "9",
    title: "Kit Automação Make/Zapier",
    description: "Guia + templates para automatizar processos",
    type: "material",
    format: "pdf",
    category: "ia",
    tags: ["automação", "make", "zapier"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&q=80",
    isFavorite: false,
    author: "Lucas Martins",
    authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
    downloads: 1560,
    views: 5400,
    rating: 4.6,
    createdAt: "2024-01-19",
    isNew: true,
    isPremium: true,
  },
  {
    id: "10",
    title: "Pitch Deck Template",
    description: "Apresentação para investidores",
    type: "material",
    format: "pdf",
    category: "produto",
    tags: ["pitch", "investidores", "startup"],
    downloadUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&q=80",
    isFavorite: false,
    author: "Thiago Nigro",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    downloads: 6780,
    views: 18500,
    rating: 4.9,
    createdAt: "2024-01-03",
    isTrending: true,
    isPremium: true,
  },
];

// Star Rating Component
const StarRating = ({ 
  rating, 
  userRating,
  onRate, 
  size = "sm",
  readonly = false 
}: { 
  rating: number; 
  userRating?: number;
  onRate?: (rating: number) => void; 
  size?: "sm" | "md" | "lg";
  readonly?: boolean;
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  const displayRating = hoverRating || userRating || rating;
  
  const sizeClasses = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  };

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          className={cn(
            "transition-colors",
            !readonly && "hover:scale-110 cursor-pointer"
          )}
          onMouseEnter={() => !readonly && setHoverRating(star)}
          onMouseLeave={() => !readonly && setHoverRating(0)}
          onClick={() => onRate?.(star)}
        >
          <Star 
            className={cn(
              sizeClasses[size],
              star <= displayRating 
                ? "fill-yellow-400 text-yellow-400" 
                : "text-muted-foreground/30"
            )} 
          />
        </button>
      ))}
      {readonly && (
        <span className="text-xs text-muted-foreground ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

// Carousel Section Component
const CarouselSection = ({ 
  title, 
  subtitle, 
  items, 
  icon: Icon,
  iconColor,
  onItemClick,
  onToggleFavorite
}: { 
  title: string; 
  subtitle: string; 
  items: Insumo[];
  icon: typeof Flame;
  iconColor: string;
  onItemClick: (item: Insumo) => void;
  onToggleFavorite: (id: string) => void;
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={cn("w-5 h-5", iconColor)} />
          <div>
            <h2 className="text-base font-semibold text-foreground">{title}</h2>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-1 -mx-4 px-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {items.map((item) => (
          <InsumoCard 
            key={item.id} 
            insumo={item} 
            onToggleFavorite={onToggleFavorite}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>
    </div>
  );
};

// Insumo Card Component - Fixed size for carousel, flexible for grid
const InsumoCard = ({ 
  insumo, 
  onToggleFavorite,
  onClick,
  fullWidth = false
}: { 
  insumo: Insumo; 
  onToggleFavorite: (id: string) => void;
  onClick: () => void;
  fullWidth?: boolean;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "cursor-pointer group",
        fullWidth ? "w-full" : "w-[260px] shrink-0"
      )}
      onClick={onClick}
    >
      <Card className="overflow-hidden border-secondary/40 bg-card hover:border-primary/50 transition-all h-full">
        {/* Thumbnail - Fixed height */}
        <div className="relative h-[140px] overflow-hidden">
          <img 
            src={insumo.thumbnail} 
            alt={insumo.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          
          {/* Status Badges - Solid colors */}
          <div className="absolute top-2 left-2 flex items-center gap-1.5">
            {insumo.isNew && (
              <Badge className="bg-emerald-500 text-white border-0 text-[10px] px-2 py-0.5 font-medium">
                Novo
              </Badge>
            )}
            {insumo.isTrending && (
              <Badge className="bg-orange-500 text-white border-0 text-[10px] px-2 py-0.5 font-medium">
                <Flame className="w-3 h-3 mr-0.5" />
                Em alta
              </Badge>
            )}
            {insumo.isPremium && (
              <Badge className="bg-amber-500 text-black border-0 text-[10px] px-2 py-0.5 font-medium">
                <Crown className="w-3 h-3 mr-0.5" />
                Premium
              </Badge>
            )}
          </div>

          {/* Format badge - Solid */}
          <Badge className="absolute top-2 right-2 bg-black/80 text-white border-0 text-[10px] px-2 py-0.5">
            {formatLabels[insumo.format]}
          </Badge>

          {/* Favorite */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(insumo.id); }}
            className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className={cn(
              "w-4 h-4",
              insumo.isFavorite ? "fill-red-500 text-red-500" : "text-white"
            )} />
          </button>

          {/* Author */}
          <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
            <img 
              src={insumo.authorAvatar} 
              alt={insumo.author}
              className="w-5 h-5 rounded-full border border-white/30 object-cover"
            />
            <span className="text-[11px] text-white font-medium">{insumo.author}</span>
          </div>
        </div>

        {/* Content - Fixed layout */}
        <div className="p-3 space-y-2">
          <h3 className="font-medium text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {insumo.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {insumo.description}
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {insumo.views >= 1000 ? `${(insumo.views / 1000).toFixed(0)}k` : insumo.views}
              </span>
              <span className="flex items-center gap-1">
                <Download className="w-3 h-3" />
                {insumo.downloads >= 1000 ? `${(insumo.downloads / 1000).toFixed(0)}k` : insumo.downloads}
              </span>
            </div>
            <StarRating rating={insumo.rating} size="sm" readonly />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

// List Card - for list view
const ListCard = ({ 
  insumo, 
  onToggleFavorite,
  onClick
}: { 
  insumo: Insumo; 
  onToggleFavorite: (id: string) => void;
  onClick: () => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="group"
    >
      <Card 
        className="flex items-center gap-4 p-3 border-secondary/40 bg-card hover:border-primary/50 transition-all cursor-pointer"
        onClick={onClick}
      >
        <img 
          src={insumo.thumbnail} 
          alt={insumo.title}
          className="w-16 h-16 rounded-lg object-cover shrink-0"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-sm text-foreground truncate group-hover:text-primary transition-colors">
              {insumo.title}
            </h3>
            {insumo.isPremium && (
              <Badge className="bg-amber-500 text-black border-0 text-[9px] px-1.5 py-0 shrink-0">
                Premium
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground truncate">{insumo.description}</p>
          <div className="flex items-center gap-4 mt-1.5">
            <span className="text-[11px] text-muted-foreground">{insumo.author}</span>
            <StarRating rating={insumo.rating} size="sm" readonly />
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8"
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(insumo.id); }}
          >
            <Heart className={cn("w-4 h-4", insumo.isFavorite && "fill-red-500 text-red-500")} />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

// Preview Modal
const PreviewModal = ({ 
  insumo, 
  onClose,
  onToggleFavorite,
  onRate,
  relatedItems,
  onSelectRelated,
  collections,
  onAddToCollection,
  onRemoveFromCollection
}: { 
  insumo: Insumo | null; 
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onRate: (id: string, rating: number) => void;
  relatedItems: Insumo[];
  onSelectRelated: (item: Insumo) => void;
  collections: Collection[];
  onAddToCollection: (collectionId: string, itemId: string) => void;
  onRemoveFromCollection: (collectionId: string, itemId: string) => void;
}) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!insumo) return null;

  const handleCopyPrompt = () => {
    const promptText = `Você é um especialista em ${insumo.category}. 
Analise o seguinte contexto e forneça insights acionáveis:

[CONTEXTO]
{Insira aqui as informações relevantes}

[OBJETIVO]  
{Descreva o resultado esperado}

Por favor, estruture sua resposta em:
1. Análise principal
2. Oportunidades identificadas  
3. Próximos passos recomendados`;

    navigator.clipboard.writeText(promptText);
    setCopied(true);
    toast({
      title: "Prompt copiado!",
      description: "Cole em sua IA favorita",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-card border border-secondary/40 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-secondary/30">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-lg">{insumo.title}</h2>
              {insumo.isPremium && (
                <Badge className="bg-amber-500 text-black border-0 text-[10px] px-2">
                  Premium
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <img src={insumo.authorAvatar} alt={insumo.author} className="w-5 h-5 rounded-full" />
                <span>{insumo.author}</span>
              </div>
              <span>•</span>
              <Badge variant="secondary" className="text-xs">{formatLabels[insumo.format]}</Badge>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5 space-y-5">
            {/* Preview Image */}
            <div className="relative rounded-xl overflow-hidden bg-secondary/20">
              <img 
                src={insumo.thumbnail} 
                alt={insumo.title}
                className="w-full h-auto max-h-[240px] object-cover"
              />
              {insumo.format === "prompt" && (
                <div className="absolute inset-0 bg-black/90 p-4 overflow-auto">
                  <pre className="text-sm text-foreground/90 whitespace-pre-wrap font-mono leading-relaxed">
{`Você é um especialista em ${insumo.category}. 
Analise o seguinte contexto e forneça insights acionáveis:

[CONTEXTO]
{Insira aqui as informações relevantes}

[OBJETIVO]  
{Descreva o resultado esperado}

Por favor, estruture sua resposta em:
1. Análise principal
2. Oportunidades identificadas  
3. Próximos passos recomendados`}
                  </pre>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="font-medium text-sm mb-2">Descrição</h3>
              <p className="text-sm text-muted-foreground">{insumo.description}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/20">
              <div>
                <p className="text-sm font-medium mb-1">Avalie este insumo</p>
                <p className="text-xs text-muted-foreground">Sua avaliação ajuda outros membros</p>
              </div>
              <StarRating 
                rating={insumo.rating} 
                userRating={insumo.userRating}
                size="lg"
                onRate={(r) => onRate(insumo.id, r)}
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-xl bg-secondary/20">
                <p className="text-lg font-bold">{insumo.views.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Visualizações</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-secondary/20">
                <p className="text-lg font-bold">{insumo.downloads.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Downloads</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-secondary/20">
                <p className="text-lg font-bold">{insumo.rating}</p>
                <p className="text-xs text-muted-foreground">Avaliação</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {insumo.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>

            {/* Related */}
            {relatedItems.length > 0 && (
              <div>
                <h3 className="font-medium text-sm mb-3">Relacionados</h3>
                <div className="grid grid-cols-2 gap-2">
                  {relatedItems.slice(0, 4).map((item) => (
                    <Card 
                      key={item.id} 
                      className="flex items-center gap-2 p-2 border-secondary/30 hover:bg-secondary/20 cursor-pointer transition-colors"
                      onClick={() => onSelectRelated(item)}
                    >
                      <img 
                        src={item.thumbnail} 
                        alt={item.title}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{item.title}</p>
                        <p className="text-[10px] text-muted-foreground">{item.author}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Bar */}
        <div className="p-4 border-t border-secondary/30 flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(insumo.id)}
          >
            <Heart className={cn("w-5 h-5", insumo.isFavorite && "fill-red-500 text-red-500")} />
          </Button>
          <AddToCollectionButton
            itemId={insumo.id}
            collections={collections}
            onAddToCollection={onAddToCollection}
            onRemoveFromCollection={onRemoveFromCollection}
          />
          <Button variant="ghost" size="icon">
            <Share2 className="w-5 h-5" />
          </Button>
          
          <div className="flex-1" />
          
          {insumo.downloadUrl && (
            <Button asChild>
              <a href={insumo.downloadUrl} download>
                <Download className="w-4 h-4 mr-2" />
                Baixar
              </a>
            </Button>
          )}
          {insumo.externalUrl && (
            <Button asChild>
              <a href={insumo.externalUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Acessar
              </a>
            </Button>
          )}
          {insumo.format === "prompt" && (
            <Button onClick={handleCopyPrompt}>
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copiado!" : "Copiar Prompt"}
            </Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

function InsumosContent() {
  const { sidebarWidth, isMobile } = useSidebarContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [insumos, setInsumos] = useState(mockInsumos);
  const [previewInsumo, setPreviewInsumo] = useState<Insumo | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  
  // Collections state
  const [collections, setCollections] = useState<Collection[]>([
    { id: "1", name: "Marketing Essencial", color: "blue", itemIds: ["1", "3"], createdAt: "2024-01-01" },
    { id: "2", name: "Para Estudar", color: "purple", itemIds: ["2", "7"], createdAt: "2024-01-02" },
  ]);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

  const createCollection = (name: string, color: string) => {
    const newCollection: Collection = {
      id: Date.now().toString(),
      name,
      color,
      itemIds: [],
      createdAt: new Date().toISOString(),
    };
    setCollections(prev => [...prev, newCollection]);
  };

  const deleteCollection = (id: string) => {
    setCollections(prev => prev.filter(c => c.id !== id));
  };

  const renameCollection = (id: string, name: string) => {
    setCollections(prev => prev.map(c => c.id === id ? { ...c, name } : c));
  };

  const addToCollection = (collectionId: string, itemId: string) => {
    setCollections(prev => prev.map(c => 
      c.id === collectionId && !c.itemIds.includes(itemId)
        ? { ...c, itemIds: [...c.itemIds, itemId] }
        : c
    ));
  };

  const removeFromCollection = (collectionId: string, itemId: string) => {
    setCollections(prev => prev.map(c => 
      c.id === collectionId
        ? { ...c, itemIds: c.itemIds.filter(id => id !== itemId) }
        : c
    ));
  };

  const toggleFavorite = (id: string) => {
    setInsumos(prev => 
      prev.map(item => 
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
    if (previewInsumo?.id === id) {
      setPreviewInsumo(prev => prev ? { ...prev, isFavorite: !prev.isFavorite } : null);
    }
  };

  const rateInsumo = (id: string, rating: number) => {
    setInsumos(prev => 
      prev.map(item => 
        item.id === id ? { ...item, userRating: rating } : item
      )
    );
    if (previewInsumo?.id === id) {
      setPreviewInsumo(prev => prev ? { ...prev, userRating: rating } : null);
    }
  };

  const filteredInsumos = insumos.filter(insumo => {
    const matchesSearch = insumo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insumo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insumo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || insumo.category === selectedCategory;
    const matchesFavorite = !showFavoritesOnly || insumo.isFavorite;
    
    // Filter by selected collection
    const matchesCollection = !selectedCollection || 
      collections.find(c => c.id === selectedCollection)?.itemIds.includes(insumo.id);

    return matchesSearch && matchesCategory && matchesFavorite && matchesCollection;
  });

  const trendingItems = insumos.filter(i => i.isTrending);
  const newItems = insumos.filter(i => i.isNew);
  const premiumItems = insumos.filter(i => i.isPremium);
  const favoriteCount = insumos.filter(i => i.isFavorite).length;

  const relatedItems = previewInsumo 
    ? insumos.filter(i => i.category === previewInsumo.category && i.id !== previewInsumo.id)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      
      <div 
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: isMobile ? 0 : `${sidebarWidth}px` }}
      >
        <TopHeader />
        
        <main className="p-4 md:p-6 lg:p-8 space-y-6 pb-20 md:pb-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">
                Biblioteca de Insumos
              </h1>
              <p className="text-sm text-muted-foreground">
                Materiais, ferramentas e templates curados
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar insumos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-card border-secondary/40"
              />
            </div>
          </div>

          {/* Carousels */}
          <CarouselSection
            title="Em Alta"
            subtitle="Os mais acessados"
            items={trendingItems}
            icon={Flame}
            iconColor="text-orange-500"
            onItemClick={setPreviewInsumo}
            onToggleFavorite={toggleFavorite}
          />

          <CarouselSection
            title="Novidades"
            subtitle="Acabou de chegar"
            items={newItems}
            icon={Sparkles}
            iconColor="text-emerald-500"
            onItemClick={setPreviewInsumo}
            onToggleFavorite={toggleFavorite}
          />

          <CarouselSection
            title="Premium"
            subtitle="Conteúdo exclusivo"
            items={premiumItems}
            icon={Crown}
            iconColor="text-amber-500"
            onItemClick={setPreviewInsumo}
            onToggleFavorite={toggleFavorite}
          />

          {/* Collections Bar */}
          <div className="pt-4 border-t border-secondary/20">
            <CollectionsBar
              collections={collections}
              onCreateCollection={createCollection}
              onDeleteCollection={deleteCollection}
              onRenameCollection={renameCollection}
              selectedCollection={selectedCollection}
              onSelectCollection={setSelectedCollection}
            />
          </div>

          {/* Filters - Clean */}
          <div className="flex items-center gap-3">
            <ScrollArea className="flex-1">
              <div className="flex items-center gap-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={selectedCategory === cat.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat.id)}
                    className="shrink-0 h-8"
                  >
                    {cat.label}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={cn("h-8", showFavoritesOnly && "text-red-500")}
              >
                <Heart className={cn("w-4 h-4 mr-1", showFavoritesOnly && "fill-red-500")} />
                {favoriteCount}
              </Button>
              
              <div className="flex items-center bg-secondary/30 rounded-lg p-0.5">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("h-7 w-7 rounded-md", viewMode === "grid" && "bg-background")}
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("h-7 w-7 rounded-md", viewMode === "list" && "bg-background")}
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          <AnimatePresence mode="popLayout">
            {filteredInsumos.length > 0 ? (
              viewMode === "grid" ? (
              <motion.div 
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
                >
                  {filteredInsumos.map((insumo) => (
                    <InsumoCard
                      key={insumo.id}
                      insumo={insumo}
                      onToggleFavorite={toggleFavorite}
                      onClick={() => setPreviewInsumo(insumo)}
                      fullWidth
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div layout className="space-y-2">
                  {filteredInsumos.map((insumo) => (
                    <ListCard
                      key={insumo.id}
                      insumo={insumo}
                      onToggleFavorite={toggleFavorite}
                      onClick={() => setPreviewInsumo(insumo)}
                    />
                  ))}
                </motion.div>
              )
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <FolderOpen className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
                <h3 className="font-medium text-muted-foreground">
                  Nenhum insumo encontrado
                </h3>
                <Button 
                  variant="link" 
                  className="mt-2"
                  onClick={() => { setSearchQuery(""); setSelectedCategory("all"); setShowFavoritesOnly(false); }}
                >
                  Limpar filtros
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewInsumo && (
          <PreviewModal 
            insumo={previewInsumo} 
            onClose={() => setPreviewInsumo(null)}
            onToggleFavorite={toggleFavorite}
            onRate={rateInsumo}
            relatedItems={relatedItems}
            onSelectRelated={setPreviewInsumo}
            collections={collections}
            onAddToCollection={addToCollection}
            onRemoveFromCollection={removeFromCollection}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Insumos() {
  return (
    <SidebarProvider>
      <InsumosContent />
    </SidebarProvider>
  );
}
