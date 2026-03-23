import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { TopHeader } from "@/components/layout/TopHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Radio, 
  Calendar, 
  Play, 
  Clock, 
  Users, 
  Bell, 
  BellOff,
  MessageSquare,
  HelpCircle,
  BarChart3,
  CheckCircle,
  Send,
  ThumbsUp,
  Eye,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LiveReactions } from "@/components/ao-vivo/LiveReactions";
import { EmptyLiveState } from "@/components/ao-vivo/EmptyLiveState";
import { AoVivoSkeleton } from "@/components/ao-vivo/AoVivoSkeleton";
import { MobileBottomNav } from "@/components/ao-vivo/MobileBottomNav";
import { ReplayPlayerModal } from "@/components/ao-vivo/ReplayPlayerModal";

// Dados mockados
const liveAtual = {
  id: "1",
  titulo: "Masterclass: Liderança em Tempos de Mudança",
  instrutor: "Carlos Silva",
  instrutorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  espectadores: 234,
  iniciou: "14:30",
  duracao: "1h 30min",
  progresso: 45,
  categoria: "Liderança",
  xp: 150
};

const proximasLives = [
  {
    id: "2",
    titulo: "Workshop: Excel Avançado para Gestão",
    instrutor: "Ana Costa",
    instrutorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    data: "25 Jan",
    hora: "10:00",
    inscritos: 156,
    notificacao: true,
    categoria: "Ferramentas"
  },
  {
    id: "3",
    titulo: "Q&A: Carreira em Tecnologia",
    instrutor: "Pedro Santos",
    instrutorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    data: "26 Jan",
    hora: "15:00",
    inscritos: 89,
    notificacao: false,
    categoria: "Carreira"
  },
  {
    id: "4",
    titulo: "Mentoria Coletiva: Primeiros 90 Dias",
    instrutor: "Maria Oliveira",
    instrutorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    data: "28 Jan",
    hora: "14:00",
    inscritos: 203,
    notificacao: true,
    categoria: "Mentoria"
  }
];

const replays = [
  {
    id: "r1",
    titulo: "Fundamentos de Gestão de Projetos",
    instrutor: "Carlos Silva",
    instrutorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    data: "20 Jan",
    duracao: "1h 45min",
    visualizacoes: 1234,
    categoria: "Gestão",
    assistido: true,
    progresso: 100
  },
  {
    id: "r2",
    titulo: "Comunicação Assertiva no Trabalho",
    instrutor: "Ana Costa",
    instrutorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    data: "18 Jan",
    duracao: "1h 15min",
    visualizacoes: 892,
    categoria: "Soft Skills",
    assistido: false,
    progresso: 35
  },
  {
    id: "r3",
    titulo: "Introdução ao Power BI",
    instrutor: "Pedro Santos",
    instrutorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    data: "15 Jan",
    duracao: "2h 00min",
    visualizacoes: 2156,
    categoria: "Ferramentas",
    assistido: false,
    progresso: 0
  }
];

const chatMessages = [
  { id: 1, user: "João M.", avatar: "JM", message: "Excelente conteúdo!", time: "14:35" },
  { id: 2, user: "Maria L.", avatar: "ML", message: "Como aplicar isso em equipes remotas?", time: "14:37" },
  { id: 3, user: "Pedro S.", avatar: "PS", message: "👏👏👏", time: "14:38" },
  { id: 4, user: "Ana C.", avatar: "AC", message: "Alguém tem o material de apoio?", time: "14:40" },
];

const perguntas = [
  { id: 1, user: "Lucas R.", pergunta: "Qual a diferença entre liderança e gestão?", votos: 24, respondida: false },
  { id: 2, user: "Carla M.", pergunta: "Como lidar com resistência à mudança?", votos: 18, respondida: true },
  { id: 3, user: "Bruno F.", pergunta: "Dicas para feedback construtivo?", votos: 12, respondida: false },
];

const enqueteAtiva = {
  pergunta: "Qual seu maior desafio como líder?",
  opcoes: [
    { texto: "Comunicação", votos: 45 },
    { texto: "Delegação", votos: 32 },
    { texto: "Motivação da equipe", votos: 28 },
    { texto: "Gestão de conflitos", votos: 15 },
  ],
  totalVotos: 120,
  votou: false
};

const listaPresenca = {
  tempoAssistido: 42, // minutos
  tempoTotal: 90, // minutos
  percentualMinimo: 75,
  xpGanho: 0,
  xpPotencial: 150
};

const AoVivoContent = () => {
  const { sidebarWidth } = useSidebarContext();
  const [isLoading, setIsLoading] = useState(true);
  const [isLiveActive, setIsLiveActive] = useState(true); // Toggle to test empty state
  const [activeTab, setActiveTab] = useState("ao-vivo");
  const [notificacoes, setNotificacoes] = useState<Record<string, boolean>>(
    proximasLives.reduce((acc, live) => ({ ...acc, [live.id]: live.notificacao }), {})
  );
  const [chatInput, setChatInput] = useState("");
  const [perguntaInput, setPerguntaInput] = useState("");
  const [votouEnquete, setVotouEnquete] = useState(enqueteAtiva.votou);
  const [opcaoVotada, setOpcaoVotada] = useState<number | null>(null);
  const [selectedReplay, setSelectedReplay] = useState<typeof replays[0] | null>(null);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleNotificacao = (id: string) => {
    setNotificacoes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const percentualPresenca = Math.round((listaPresenca.tempoAssistido / listaPresenca.tempoTotal) * 100);
  const atingiuPresenca = percentualPresenca >= listaPresenca.percentualMinimo;

  // Show skeleton while loading
  if (isLoading) {
    return (
      <div 
        className="min-h-screen bg-background flex-1 transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopHeader />
        <div className="px-4 md:px-8 py-4 md:py-6">
          <AoVivoSkeleton />
        </div>
        <MobileBottomNav />
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-background flex-1 transition-all duration-300"
      style={{ marginLeft: `${sidebarWidth}px` }}
    >
      <TopHeader />
      <div className="px-4 md:px-8 py-4 md:py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-live/20">
            <Radio className="h-6 w-6 text-live" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Ao Vivo</h1>
            <p className="text-muted-foreground text-sm">Lives, replays e interações em tempo real</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 md:space-y-6">
          <TabsList className="bg-card/50 border border-border/50 w-full flex">
            <TabsTrigger value="ao-vivo" className="gap-1 md:gap-2 px-2 sm:px-4 md:px-8 flex-1 text-xs sm:text-sm">
              <Radio className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Ao Vivo Agora</span>
              <span className="sm:hidden">Ao Vivo</span>
            </TabsTrigger>
            <TabsTrigger value="agenda" className="gap-1 md:gap-2 px-2 sm:px-4 md:px-8 flex-1 text-xs sm:text-sm">
              <Calendar className="h-3 w-3 md:h-4 md:w-4" />
              Agenda
            </TabsTrigger>
            <TabsTrigger value="replays" className="gap-1 md:gap-2 px-2 sm:px-4 md:px-8 flex-1 text-xs sm:text-sm">
              <Play className="h-3 w-3 md:h-4 md:w-4" />
              Replays
            </TabsTrigger>
          </TabsList>

          {/* Tab: Ao Vivo Agora */}
          <TabsContent value="ao-vivo" className="space-y-6">
            {/* Empty state when no live is active */}
            {!isLiveActive ? (
              <EmptyLiveState onViewAgenda={() => setActiveTab("agenda")} />
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Player Principal */}
              <div className="lg:col-span-2 space-y-4">
                <Card className="bg-card/50 border-border/50 overflow-hidden">
                  {/* Video Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-20 h-20 rounded-full bg-live/20 flex items-center justify-center mx-auto animate-pulse">
                          <Radio className="h-10 w-10 text-live" />
                        </div>
                        <p className="text-muted-foreground">Transmissão em andamento</p>
                      </div>
                    </div>
                    
                    {/* Badge Ao Vivo */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <Badge className="bg-live text-live-foreground gap-1.5 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-live-foreground"></span>
                        AO VIVO
                      </Badge>
                      <Badge variant="secondary" className="gap-1">
                        <Users className="h-3 w-3" />
                        {liveAtual.espectadores}
                      </Badge>
                    </div>

                    {/* Barra de Progresso */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <Progress value={liveAtual.progresso} className="h-1" />
                    </div>
                  </div>

                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-12 w-12 border-2 border-primary/50">
                          <AvatarImage src={liveAtual.instrutorAvatar} />
                          <AvatarFallback>{liveAtual.instrutor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h2 className="text-lg font-bold text-foreground">{liveAtual.titulo}</h2>
                          <p className="text-muted-foreground text-sm">{liveAtual.instrutor}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <Badge variant="outline" className="text-xs">{liveAtual.categoria}</Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Iniciou às {liveAtual.iniciou}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        +{liveAtual.xp} XP
                      </Badge>
                    </div>

                    {/* Lista de Presença */}
                    <Card className="bg-muted/30 border-border/30">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle className={`h-5 w-5 ${atingiuPresenca ? 'text-primary' : 'text-muted-foreground'}`} />
                            <span className="font-medium text-foreground">Lista de Presença</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            Mínimo: {listaPresenca.percentualMinimo}%
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {listaPresenca.tempoAssistido} min de {listaPresenca.tempoTotal} min
                            </span>
                            <span className={`font-medium ${atingiuPresenca ? 'text-primary' : 'text-foreground'}`}>
                              {percentualPresenca}%
                            </span>
                          </div>
                          <Progress 
                            value={percentualPresenca} 
                            className={`h-2 ${atingiuPresenca ? '[&>div]:bg-primary' : ''}`} 
                          />
                          <p className="text-xs text-muted-foreground">
                            {atingiuPresenca 
                              ? `✓ Presença confirmada! Você ganhará +${listaPresenca.xpPotencial} XP ao final.`
                              : `Assista mais ${Math.ceil((listaPresenca.percentualMinimo / 100) * listaPresenca.tempoTotal - listaPresenca.tempoAssistido)} min para confirmar presença.`
                            }
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>

                {/* Enquete Ativa */}
                <Card className="bg-card/50 border-border/50">
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-foreground">Enquete Ativa</h3>
                      <Badge variant="secondary" className="text-xs">{enqueteAtiva.totalVotos} votos</Badge>
                    </div>
                    
                    <p className="text-foreground font-medium">{enqueteAtiva.pergunta}</p>
                    
                    <div className="space-y-2">
                      {enqueteAtiva.opcoes.map((opcao, index) => {
                        const percentual = Math.round((opcao.votos / enqueteAtiva.totalVotos) * 100);
                        const isVotada = opcaoVotada === index;
                        
                        return (
                          <motion.button
                            key={index}
                            onClick={() => {
                              if (!votouEnquete) {
                                setOpcaoVotada(index);
                                setVotouEnquete(true);
                              }
                            }}
                            disabled={votouEnquete}
                            className={`w-full relative overflow-hidden rounded-lg border transition-all ${
                              isVotada 
                                ? 'border-primary bg-primary/10' 
                                : 'border-border/50 bg-muted/30 hover:border-border'
                            }`}
                            whileHover={!votouEnquete ? { scale: 1.01 } : {}}
                            whileTap={!votouEnquete ? { scale: 0.99 } : {}}
                          >
                            <div 
                              className="absolute inset-0 bg-primary/20 transition-all"
                              style={{ width: votouEnquete ? `${percentual}%` : '0%' }}
                            />
                            <div className="relative p-3 flex items-center justify-between">
                              <span className="text-sm font-medium text-foreground">{opcao.texto}</span>
                              {votouEnquete && (
                                <span className="text-sm font-bold text-primary">{percentual}%</span>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar: Chat e Perguntas */}
              <div className="space-y-4">
                <Tabs defaultValue="chat" className="h-full">
                  <TabsList className="w-full bg-card/50 border border-border/50">
                    <TabsTrigger value="chat" className="flex-1 gap-1.5">
                      <MessageSquare className="h-4 w-4" />
                      Chat
                    </TabsTrigger>
                    <TabsTrigger value="perguntas" className="flex-1 gap-1.5">
                      <HelpCircle className="h-4 w-4" />
                      Q&A
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="chat" className="mt-4">
                    <Card className="bg-card/50 border-border/50 h-[500px] flex flex-col">
                      <ScrollArea className="flex-1 p-4">
                        <div className="space-y-3">
                          {chatMessages.map((msg) => (
                            <div key={msg.id} className="flex items-start gap-2">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="text-xs bg-primary/20 text-primary">
                                  {msg.avatar}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-foreground">{msg.user}</span>
                                  <span className="text-xs text-muted-foreground">{msg.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground">{msg.message}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                      <div className="p-3 border-t border-border/50 space-y-3">
                        {/* Live Reactions */}
                        <LiveReactions />
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Digite sua mensagem..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            className="bg-muted/30 border-border/50"
                          />
                          <Button size="icon" className="shrink-0">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </TabsContent>

                  <TabsContent value="perguntas" className="mt-4">
                    <Card className="bg-card/50 border-border/50 h-[500px] flex flex-col">
                      <ScrollArea className="flex-1 p-4">
                        <div className="space-y-3">
                          {perguntas.map((p) => (
                            <Card 
                              key={p.id} 
                              className={`bg-muted/30 border-border/30 ${p.respondida ? 'border-l-2 border-l-green-500' : ''}`}
                            >
                              <CardContent className="p-3">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1">
                                    <p className="text-sm font-medium text-foreground">{p.pergunta}</p>
                                    <p className="text-xs text-muted-foreground mt-1">por {p.user}</p>
                                  </div>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="shrink-0 gap-1.5 text-muted-foreground hover:text-primary"
                                  >
                                    <ThumbsUp className="h-4 w-4" />
                                    {p.votos}
                                  </Button>
                                </div>
                                {p.respondida && (
                                  <Badge variant="secondary" className="mt-2 text-xs gap-1 bg-primary/20 text-primary">
                                    <CheckCircle className="h-3 w-3" />
                                    Respondida
                                  </Badge>
                                )}
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </ScrollArea>
                      <div className="p-3 border-t border-border/50">
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Faça uma pergunta..."
                            value={perguntaInput}
                            onChange={(e) => setPerguntaInput(e.target.value)}
                            className="bg-muted/30 border-border/50"
                          />
                          <Button size="icon" className="shrink-0">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
            )}
          </TabsContent>

          {/* Tab: Agenda */}
          <TabsContent value="agenda" className="space-y-4">
            <div className="space-y-4">
              {proximasLives.map((live, index) => (
                <motion.div
                  key={live.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        {/* Data */}
                        <div className="text-center shrink-0 w-16">
                          <div className="text-2xl font-bold text-primary">{live.data.split(' ')[0]}</div>
                          <div className="text-xs text-muted-foreground uppercase">{live.data.split(' ')[1]}</div>
                          <div className="text-sm font-medium text-foreground mt-1">{live.hora}</div>
                        </div>

                        {/* Divider */}
                        <div className="w-px h-16 bg-border/50" />

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-10 w-10 border border-border/50">
                              <AvatarImage src={live.instrutorAvatar} />
                              <AvatarFallback>{live.instrutor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground truncate">{live.titulo}</h3>
                              <p className="text-sm text-muted-foreground">{live.instrutor}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <Badge variant="outline" className="text-xs">{live.categoria}</Badge>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Users className="h-3 w-3" />
                                  {live.inscritos} inscritos
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleNotificacao(live.id)}
                            className={notificacoes[live.id] ? 'text-primary' : 'text-muted-foreground'}
                          >
                            {notificacoes[live.id] ? (
                              <Bell className="h-5 w-5" />
                            ) : (
                              <BellOff className="h-5 w-5" />
                            )}
                          </Button>
                          <Button variant="secondary" className="gap-2">
                            <Calendar className="h-4 w-4" />
                            Agendar
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Tab: Replays */}
          <TabsContent value="replays" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {replays.map((replay, index) => (
                <motion.div
                  key={replay.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedReplay(replay)}
                >
                  <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
                    {/* Thumbnail */}
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-black/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="h-7 w-7 text-white ml-1" />
                        </div>
                      </div>
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex gap-2">
                        <Badge variant="secondary" className="text-xs">{replay.categoria}</Badge>
                        {replay.assistido && (
                          <Badge className="bg-primary/20 text-primary text-xs gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Assistido
                          </Badge>
                        )}
                      </div>

                      {/* Duração */}
                      <div className="absolute bottom-3 right-3">
                        <Badge variant="secondary" className="text-xs bg-black/70 text-white">
                          {replay.duracao}
                        </Badge>
                      </div>

                      {/* Progress */}
                      {replay.progresso > 0 && replay.progresso < 100 && (
                        <div className="absolute bottom-0 left-0 right-0">
                          <Progress value={replay.progresso} className="h-1 rounded-none" />
                        </div>
                      )}
                    </div>

                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-10 w-10 border border-border/50">
                          <AvatarImage src={replay.instrutorAvatar} />
                          <AvatarFallback>{replay.instrutor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground text-sm line-clamp-2">{replay.titulo}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{replay.instrutor}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {replay.visualizacoes.toLocaleString()}
                            </span>
                            <span>{replay.data}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Replay Player Modal */}
        <ReplayPlayerModal
          replay={selectedReplay}
          open={!!selectedReplay}
          onClose={() => setSelectedReplay(null)}
        />
      </div>
      <MobileBottomNav />
    </div>
  );
};

const AoVivo = () => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <AoVivoContent />
    </SidebarProvider>
  );
};

export default AoVivo;
