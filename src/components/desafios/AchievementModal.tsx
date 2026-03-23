import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  Lock, 
  CheckCircle, 
  Star, 
  Gift,
  Sparkles,
  Calendar
} from "lucide-react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Conquista {
  id: string;
  titulo: string;
  descricao: string;
  icone: LucideIcon;
  raridade: string;
  dificuldade: "fácil" | "médio" | "difícil";
  desbloqueada: boolean;
  dataDesbloqueio?: string;
  progresso?: number;
  meta?: number;
}

interface AchievementModalProps {
  conquista: Conquista | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const getRaridadeColors = (raridade: string) => {
  switch (raridade) {
    case "comum": 
      return {
        bg: "from-zinc-600/30 to-zinc-800/30",
        border: "border-zinc-500/50",
        text: "text-zinc-300",
        glow: ""
      };
    case "raro": 
      return {
        bg: "from-secondary/30 to-secondary/10",
        border: "border-secondary/50",
        text: "text-secondary",
        glow: "shadow-lg shadow-secondary/20"
      };
    case "épico": 
      return {
        bg: "from-accent/40 to-accent/15",
        border: "border-accent/60",
        text: "text-accent",
        glow: "shadow-lg shadow-accent/30"
      };
    case "lendário": 
      return {
        bg: "from-primary/40 via-primary/25 to-primary/10",
        border: "border-primary/60",
        text: "text-primary",
        glow: "shadow-xl shadow-primary/40"
      };
    default: 
      return {
        bg: "from-muted to-muted/50",
        border: "border-border",
        text: "text-muted-foreground",
        glow: ""
      };
  }
};

const getDificuldadeColors = (dificuldade: string) => {
  switch (dificuldade) {
    case "fácil": 
      return {
        bg: "bg-emerald-500",
        gradientBg: "from-emerald-500/30 to-emerald-800/20",
        border: "border-emerald-500/50",
        text: "text-white",
        iconText: "text-emerald-400",
        glow: "shadow-lg shadow-emerald-500/30",
        label: "Fácil"
      };
    case "médio": 
      return {
        bg: "bg-violet-500",
        gradientBg: "from-violet-500/30 to-violet-800/20",
        border: "border-violet-500/50",
        text: "text-white",
        iconText: "text-violet-400",
        glow: "shadow-lg shadow-violet-500/30",
        label: "Médio"
      };
    case "difícil": 
      return {
        bg: "bg-red-500",
        gradientBg: "from-red-500/30 to-red-800/20",
        border: "border-red-500/50",
        text: "text-white",
        iconText: "text-red-400",
        glow: "shadow-lg shadow-red-500/30",
        label: "Difícil"
      };
    default: 
      return {
        bg: "bg-muted",
        gradientBg: "from-muted to-muted/50",
        border: "border-border",
        text: "text-muted-foreground",
        iconText: "text-muted-foreground",
        glow: "",
        label: dificuldade
      };
  }
};

const getRequisitos = (conquista: Conquista) => {
  const requisitos: { texto: string; completo: boolean }[] = [];
  
  switch (conquista.id) {
    case "c1":
      requisitos.push({ texto: "Assistir uma aula completa", completo: conquista.desbloqueada });
      break;
    case "c2":
      requisitos.push({ texto: "Manter sequência por 7 dias consecutivos", completo: conquista.desbloqueada });
      break;
    case "c3":
      requisitos.push({ texto: `Completar ${conquista.meta || 100} aulas`, completo: conquista.desbloqueada });
      break;
    case "c4":
      requisitos.push({ texto: `Alcançar nível ${conquista.meta || 50}`, completo: conquista.desbloqueada });
      break;
    case "c5":
      requisitos.push({ texto: `Conectar-se com ${conquista.meta || 25} colegas`, completo: conquista.desbloqueada });
      break;
    case "c6":
      requisitos.push({ texto: `Completar ${conquista.meta || 5} trilhas`, completo: conquista.desbloqueada });
      break;
    default:
      requisitos.push({ texto: conquista.descricao, completo: conquista.desbloqueada });
  }
  
  return requisitos;
};

const getRecompensas = (conquista: Conquista) => {
  const baseXP = {
    "comum": 100,
    "raro": 250,
    "épico": 500,
    "lendário": 1000
  };
  
  const recompensas = [
    { tipo: "XP", valor: baseXP[conquista.raridade as keyof typeof baseXP] || 100, icone: Sparkles }
  ];
  
  if (conquista.raridade === "raro" || conquista.raridade === "épico" || conquista.raridade === "lendário") {
    recompensas.push({ tipo: "Badge Exclusivo", valor: 1, icone: Star });
  }
  
  if (conquista.raridade === "épico" || conquista.raridade === "lendário") {
    recompensas.push({ tipo: "Destaque no Perfil", valor: 1, icone: Gift });
  }
  
  return recompensas;
};

export function AchievementModal({ conquista, open, onOpenChange }: AchievementModalProps) {
  if (!conquista) return null;
  
  const diffColors = getDificuldadeColors(conquista.dificuldade);
  const raridadeColors = getRaridadeColors(conquista.raridade);
  const requisitos = getRequisitos(conquista);
  const recompensas = getRecompensas(conquista);
  const IconComponent = conquista.icone;
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border/50 p-0 overflow-hidden">
        {/* Header com ícone */}
        <div className={`relative bg-gradient-to-br ${diffColors.gradientBg} p-6 ${diffColors.border} border-b`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
          
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 ${
                conquista.desbloqueada 
                  ? `bg-gradient-to-br from-background/80 to-background/40 ${diffColors.glow}` 
                  : 'bg-muted/50'
              }`}
            >
              {conquista.desbloqueada ? (
                <IconComponent className={`h-10 w-10 ${diffColors.iconText}`} />
              ) : (
                <Lock className="h-8 w-8 text-muted-foreground" />
              )}
            </motion.div>
            
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-foreground">
                {conquista.titulo}
              </DialogTitle>
            </DialogHeader>
            
            <p className="text-sm text-muted-foreground mt-1">{conquista.descricao}</p>
            
            <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
              <Badge className={`capitalize ${raridadeColors.text} ${raridadeColors.border} bg-background/20`} variant="outline">
                {conquista.raridade}
              </Badge>
              <Badge className={`capitalize font-semibold ${getDificuldadeColors(conquista.dificuldade).bg} ${getDificuldadeColors(conquista.dificuldade).text}`}>
                {getDificuldadeColors(conquista.dificuldade).label}
              </Badge>
              {conquista.desbloqueada && (
                <Badge className="bg-secondary/20 text-secondary border-secondary/30" variant="outline">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Desbloqueada
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        {/* Conteúdo */}
        <div className="p-5 space-y-5">
          {/* Progresso (se não desbloqueada) */}
          {!conquista.desbloqueada && conquista.progresso !== undefined && conquista.meta && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-medium text-foreground">
                  {conquista.progresso}/{conquista.meta}
                </span>
              </div>
              <Progress 
                value={(conquista.progresso / conquista.meta) * 100} 
                className="h-2.5" 
              />
              <p className="text-xs text-muted-foreground text-center">
                Faltam {conquista.meta - conquista.progresso} para desbloquear
              </p>
            </div>
          )}
          
          {/* Data de desbloqueio */}
          {conquista.desbloqueada && conquista.dataDesbloqueio && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 rounded-lg px-3 py-2">
              <Calendar className="h-4 w-4" />
              <span>Desbloqueada em {conquista.dataDesbloqueio}</span>
            </div>
          )}
          
          {/* Requisitos */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" />
              Requisitos
            </h4>
            <div className="space-y-1.5">
              {requisitos.map((req, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-2 text-sm p-2 rounded-lg ${
                    req.completo ? 'bg-secondary/10 text-secondary' : 'bg-muted/30 text-muted-foreground'
                  }`}
                >
                  {req.completo ? (
                    <CheckCircle className="h-4 w-4 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/50 shrink-0" />
                  )}
                  <span>{req.texto}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Recompensas */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Gift className="h-4 w-4 text-accent" />
              Recompensas
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {recompensas.map((rec, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20"
                >
                  <rec.icone className="h-4 w-4 text-primary shrink-0" />
                  <div className="text-xs">
                    <span className="font-medium text-foreground">
                      {rec.tipo === "XP" ? `+${rec.valor} XP` : rec.tipo}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Botão de ação */}
          {!conquista.desbloqueada && (
            <Button className="w-full" variant="default">
              Ver como desbloquear
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
