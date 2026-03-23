import { useState } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { TopHeader } from "@/components/layout/TopHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  Flame, 
  Trophy, 
  Crown,
  Rocket,
  Gift,
  CheckCircle,
  Clock,
  Lock,
  Sparkles,
  Medal,
  Mountain,
  GraduationCap,
  MessagesSquare,
  FileText,
  UserPlus,
  Radio,
  Compass,
  Gem,
  Swords,
  Heart
} from "lucide-react";
import { motion } from "framer-motion";
import { MobileBottomNav } from "@/components/ao-vivo/MobileBottomNav";
import { AchievementModal } from "@/components/desafios/AchievementModal";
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

// Dados mockados
const streakData = {
  current: 12,
  best: 28,
  multiplier: 1.5,
  nextMilestone: 14,
  todayCompleted: true
};

const dailyChallenges = [
  {
    id: "d1",
    titulo: "Assistir uma aula completa",
    descricao: "Complete qualquer aula de um módulo",
    xp: 50,
    progresso: 1,
    meta: 1,
    icone: GraduationCap,
    completo: true,
    categoria: "Aprendizado"
  },
  {
    id: "d2",
    titulo: "Participar do fórum",
    descricao: "Comente ou responda em uma discussão",
    xp: 30,
    progresso: 0,
    meta: 1,
    icone: MessagesSquare,
    completo: false,
    categoria: "Comunidade"
  },
  {
    id: "d3",
    titulo: "Ler material complementar",
    descricao: "Acesse um PDF ou link de apoio",
    xp: 25,
    progresso: 0,
    meta: 1,
    icone: FileText,
    completo: false,
    categoria: "Leitura"
  }
];

const weeklyChallenges = [
  {
    id: "w1",
    titulo: "Maratonista",
    descricao: "Complete 5 aulas esta semana",
    xp: 200,
    progresso: 3,
    meta: 5,
    icone: Rocket,
    completo: false,
    diasRestantes: 4,
    categoria: "Performance"
  },
  {
    id: "w2",
    titulo: "Explorador de Trilhas",
    descricao: "Avance em 2 trilhas diferentes",
    xp: 150,
    progresso: 1,
    meta: 2,
    icone: Compass,
    completo: false,
    diasRestantes: 4,
    categoria: "Exploração"
  },
  {
    id: "w3",
    titulo: "Ao Vivo Presente",
    descricao: "Participe de uma live com presença confirmada",
    xp: 250,
    progresso: 1,
    meta: 1,
    icone: Radio,
    completo: true,
    diasRestantes: 4,
    categoria: "Engajamento"
  },
  {
    id: "w4",
    titulo: "Networking Ativo",
    descricao: "Conecte-se com 3 colegas",
    xp: 100,
    progresso: 1,
    meta: 3,
    icone: UserPlus,
    completo: false,
    diasRestantes: 4,
    categoria: "Social"
  }
];

const conquistas: Conquista[] = [
  {
    id: "c1",
    titulo: "Primeira Aula",
    descricao: "Complete sua primeira aula",
    icone: GraduationCap,
    raridade: "comum",
    dificuldade: "fácil",
    desbloqueada: true,
    dataDesbloqueio: "15 Jan 2025"
  },
  {
    id: "c2",
    titulo: "Streak de 7 Dias",
    descricao: "Mantenha uma sequência de 7 dias",
    icone: Flame,
    raridade: "raro",
    dificuldade: "fácil",
    desbloqueada: true,
    dataDesbloqueio: "22 Jan 2025"
  },
  {
    id: "c3",
    titulo: "Mestre do Conhecimento",
    descricao: "Complete 100 aulas",
    icone: Trophy,
    raridade: "épico",
    dificuldade: "difícil",
    progresso: 42,
    meta: 100,
    desbloqueada: false
  },
  {
    id: "c4",
    titulo: "Lendário Aprendiz",
    descricao: "Alcance o nível 50",
    icone: Crown,
    raridade: "lendário",
    dificuldade: "difícil",
    progresso: 12,
    meta: 50,
    desbloqueada: false
  },
  {
    id: "c5",
    titulo: "Social Butterfly",
    descricao: "Conecte-se com 25 pessoas",
    icone: Heart,
    raridade: "raro",
    dificuldade: "médio",
    progresso: 8,
    meta: 25,
    desbloqueada: false
  },
  {
    id: "c6",
    titulo: "Trilheiro Master",
    descricao: "Complete 5 trilhas",
    icone: Mountain,
    raridade: "épico",
    dificuldade: "médio",
    progresso: 1,
    meta: 5,
    desbloqueada: false
  }
];

const desbloqueaveisDisponiveis = [
  {
    id: "u1",
    titulo: "Avatar Mestre",
    descricao: "Avatar exclusivo",
    progresso: 42,
    meta: 50,
    icone: Gem
  },
  {
    id: "u2",
    titulo: "Tema Dark Gold",
    descricao: "Tema premium",
    progresso: 12,
    meta: 30,
    icone: Sparkles
  }
];

const getRaridadeBg = (raridade: string) => {
  switch (raridade) {
    case "comum": return "from-zinc-600/20 to-zinc-800/20 border-zinc-500/30";
    case "raro": return "from-secondary/20 to-secondary/5 border-secondary/40";
    case "épico": return "from-accent/30 to-accent/10 border-accent/50";
    case "lendário": return "from-primary/30 via-primary/20 to-primary/5 border-primary/50";
    default: return "from-muted to-muted/50";
  }
};

const getRaridadeGlow = (raridade: string) => {
  switch (raridade) {
    case "raro": return "shadow-secondary/20";
    case "épico": return "shadow-accent/30";
    case "lendário": return "shadow-primary/40";
    default: return "";
  }
};

const getDificuldadeColors = (dificuldade: string) => {
  switch (dificuldade) {
    case "fácil": 
      return {
        bg: "bg-emerald-500",
        text: "text-white",
        border: "border-emerald-400"
      };
    case "médio": 
      return {
        bg: "bg-violet-500",
        text: "text-white",
        border: "border-violet-400"
      };
    case "difícil": 
      return {
        bg: "bg-red-500",
        text: "text-white",
        border: "border-red-400"
      };
    default: 
      return {
        bg: "bg-muted",
        text: "text-muted-foreground",
        border: "border-border"
      };
  }
};

const getDificuldadeCardBg = (dificuldade: string) => {
  switch (dificuldade) {
    case "fácil": return "from-emerald-500/20 to-emerald-800/20 border-emerald-500/40";
    case "médio": return "from-violet-500/20 to-violet-800/20 border-violet-500/40";
    case "difícil": return "from-red-500/20 to-red-800/20 border-red-500/40";
    default: return "from-muted to-muted/50 border-border";
  }
};

const getDificuldadeGlow = (dificuldade: string) => {
  switch (dificuldade) {
    case "fácil": return "shadow-emerald-500/30";
    case "médio": return "shadow-violet-500/30";
    case "difícil": return "shadow-red-500/30";
    default: return "";
  }
};

const getDificuldadeProgressColor = (dificuldade: string) => {
  switch (dificuldade) {
    case "fácil": return "from-emerald-500 to-emerald-400";
    case "médio": return "from-violet-500 to-violet-400";
    case "difícil": return "from-red-500 to-red-400";
    default: return "from-primary to-secondary";
  }
};

const DesafiosContent = () => {
  const { sidebarWidth } = useSidebarContext();
  const [selectedConquista, setSelectedConquista] = useState<Conquista | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const xpHoje = dailyChallenges.filter(d => d.completo).reduce((acc, d) => acc + d.xp, 0) +
                 weeklyChallenges.filter(d => d.completo).reduce((acc, d) => acc + d.xp, 0);

  const handleConquistaClick = (conquista: Conquista) => {
    setSelectedConquista(conquista);
    setModalOpen(true);
  };

  return (
    <div 
      className="min-h-screen bg-background flex-1 transition-all duration-300 pb-20 md:pb-0"
      style={{ marginLeft: `${sidebarWidth}px` }}
    >
      <TopHeader />
      <div className="px-4 md:px-8 py-4 md:py-6 space-y-8">
        
        {/* Header com Streak */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary/20 via-card to-accent/20 border border-primary/30 p-4 md:p-5">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 md:w-18 md:h-18 rounded-full bg-gradient-to-br from-primary via-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/40">
                  <Flame className="h-8 w-8 md:h-9 md:w-9 text-primary-foreground" />
                </div>
                {streakData.todayCompleted && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center border-2 border-background">
                    <CheckCircle className="h-4 w-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-baseline gap-1.5 justify-center md:justify-start">
                  <span className="text-3xl md:text-4xl font-bold text-foreground">{streakData.current}</span>
                  <span className="text-base text-muted-foreground">dias</span>
                </div>
                <p className="text-sm text-muted-foreground">de sequência ativa</p>
                <div className="flex items-center gap-2 mt-2 justify-center md:justify-start flex-wrap">
                  <Badge className="bg-accent text-accent-foreground px-2 py-0.5 text-xs">
                    {streakData.multiplier}x XP
                  </Badge>
                  <Badge className="bg-primary/20 text-primary border-primary/30 px-2 py-0.5 text-xs">
                    +{xpHoje} XP hoje
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-1.5">
              <p className="text-xs text-muted-foreground">Próximo bônus em</p>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold text-primary">{streakData.nextMilestone - streakData.current}</span>
                <span className="text-sm text-muted-foreground">dias</span>
              </div>
              <Progress 
                value={(streakData.current / streakData.nextMilestone) * 100} 
                className="w-32 h-2" 
              />
            </div>
          </div>
        </div>

        {/* Desafios Diários - Cards Horizontais */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <Rocket className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Desafios Diários</h2>
                <p className="text-sm text-muted-foreground">Renova em 6h 42min</p>
              </div>
            </div>
            <Badge variant="outline" className="gap-1">
              <CheckCircle className="h-3 w-3" />
              {dailyChallenges.filter(d => d.completo).length}/{dailyChallenges.length}
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {dailyChallenges.map((desafio, index) => (
              <motion.div
                key={desafio.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`overflow-hidden border-border/50 hover:border-primary/30 transition-all bg-card/80`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        desafio.completo 
                          ? 'bg-primary/20' 
                          : 'bg-muted/50'
                      }`}>
                        <desafio.icone className={`h-6 w-6 ${
                          desafio.completo ? 'text-primary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground text-sm truncate">{desafio.titulo}</h3>
                              {desafio.completo && <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{desafio.descricao}</p>
                          </div>
                          <Badge className={`shrink-0 text-xs ${
                            desafio.completo 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-primary/20 text-primary'
                          }`}>
                            +{desafio.xp}
                          </Badge>
                        </div>
                        
                        <div className="mt-3">
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${(desafio.progresso / desafio.meta) * 100}%` }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Desafios Semanais - Cards Horizontais */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-secondary/20">
                <Target className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Desafios Semanais</h2>
                <p className="text-sm text-muted-foreground">Renova em 4 dias</p>
              </div>
            </div>
            <Badge variant="outline" className="gap-1">
              <CheckCircle className="h-3 w-3" />
              {weeklyChallenges.filter(d => d.completo).length}/{weeklyChallenges.length}
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {weeklyChallenges.map((desafio, index) => (
              <motion.div
                key={desafio.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`overflow-hidden border-border/50 hover:border-secondary/30 transition-all bg-card/80`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        desafio.completo 
                          ? 'bg-secondary/20' 
                          : 'bg-muted/50'
                      }`}>
                        <desafio.icone className={`h-6 w-6 ${
                          desafio.completo ? 'text-secondary' : 'text-muted-foreground'
                        }`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground text-sm truncate">{desafio.titulo}</h3>
                              {desafio.completo && <CheckCircle className="h-3.5 w-3.5 text-secondary shrink-0" />}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">{desafio.descricao}</p>
                          </div>
                          <Badge className={`shrink-0 text-xs ${
                            desafio.completo 
                              ? 'bg-secondary text-secondary-foreground' 
                              : 'bg-secondary/20 text-secondary'
                          }`}>
                            +{desafio.xp}
                          </Badge>
                        </div>
                        
                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-secondary to-primary rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${(desafio.progresso / desafio.meta) * 100}%` }}
                              transition={{ duration: 0.8, delay: index * 0.1 }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {desafio.progresso}/{desafio.meta}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Conquistas - Grid Gamificado */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/20">
                <Trophy className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Conquistas</h2>
                <p className="text-sm text-muted-foreground">
                  {conquistas.filter(c => c.desbloqueada).length} de {conquistas.length} desbloqueadas
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {conquistas.map((conquista, index) => (
              <motion.div
                key={conquista.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="cursor-pointer"
                onClick={() => handleConquistaClick(conquista)}
              >
                <Card className={`h-full bg-gradient-to-br ${getDificuldadeCardBg(conquista.dificuldade)} overflow-hidden ${
                  !conquista.desbloqueada ? 'opacity-60' : `shadow-lg ${getDificuldadeGlow(conquista.dificuldade)}`
                }`}>
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <motion.div 
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 ${
                        conquista.desbloqueada 
                          ? 'bg-gradient-to-br from-background/80 to-background/40' 
                          : 'bg-muted/50'
                      }`}
                      animate={conquista.desbloqueada ? { 
                        boxShadow: ['0 0 15px rgba(255,255,255,0.1)', '0 0 25px rgba(255,255,255,0.2)', '0 0 15px rgba(255,255,255,0.1)']
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {conquista.desbloqueada ? (
                        <conquista.icone className="h-8 w-8 text-foreground" />
                      ) : (
                        <Lock className="h-6 w-6 text-muted-foreground" />
                      )}
                    </motion.div>
                    
                    <h3 className="font-bold text-foreground text-xs leading-tight">{conquista.titulo}</h3>
                    
                    <Badge className={`mt-2 capitalize text-[10px] px-2 py-0.5 font-semibold ${getDificuldadeColors(conquista.dificuldade).bg} ${getDificuldadeColors(conquista.dificuldade).text}`}>
                      {conquista.dificuldade}
                    </Badge>
                    
                    {!conquista.desbloqueada && conquista.progresso !== undefined && (
                      <div className="w-full mt-2">
                        <div className="h-1.5 bg-background/50 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${getDificuldadeProgressColor(conquista.dificuldade)} rounded-full`}
                            style={{ width: `${(conquista.progresso / (conquista.meta || 1)) * 100}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-1">
                          {conquista.progresso}/{conquista.meta}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <AchievementModal 
            conquista={selectedConquista}
            open={modalOpen}
            onOpenChange={setModalOpen}
          />
        </section>

        {/* Desbloqueáveis */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Gift className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Próximos Desbloqueáveis</h2>
              <p className="text-sm text-muted-foreground">Recompensas exclusivas</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {desbloqueaveisDisponiveis.map((item, index) => {
              const progress = (item.progresso / item.meta) * 100;
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gradient-to-r from-card via-card to-primary/5 border-border/50 hover:border-primary/30 transition-all">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <item.icone className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground">{item.titulo}</h3>
                        <p className="text-sm text-muted-foreground">{item.descricao}</p>
                        <div className="mt-2">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{item.progresso}/{item.meta}</span>
                            <span className="text-primary font-medium">{Math.round(progress)}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 1 }}
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

      </div>
      <MobileBottomNav />
    </div>
  );
};

const Desafios = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <DesafiosContent />
    </SidebarProvider>
  );
};

export default Desafios;
