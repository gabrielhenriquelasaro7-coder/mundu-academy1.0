import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  Route,
  Radio,
  Target,
  Zap,
  Trophy,
  Users,
  Flame,
  Lightbulb,
  Rocket,
  Award,
  Calendar,
  TrendingUp,
  Clock,
  Play,
  Star,
  Medal,
  Crown,
  Shield,
  FileCheck,
  Download,
  ExternalLink,
  Settings,
  Eye,
} from "lucide-react";

import { SkillsSection } from "@/components/profile/SkillsSection";
import { NetworkingSection } from "@/components/profile/NetworkingSection";
import { CertificateModal } from "@/components/profile/CertificateModal";
import { ProgressSection } from "@/components/profile/ProgressSection";
import { cn } from "@/lib/utils";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { SalomaoPopup, SalomaoTrigger } from "@/components/home/SalomaoPopup";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

const stats = [
  { label: "XP Total", value: "4.850", icon: Zap, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { label: "Cursos Concluídos", value: "12", icon: BookOpen, color: "text-blue-400", bg: "bg-blue-400/10" },
  { label: "Desafios Vencidos", value: "8", icon: Trophy, color: "text-amber-400", bg: "bg-amber-400/10" },
  { label: "Conexões", value: "156", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
];

const achievements = [
  { icon: Rocket, title: "Primeiro Curso", desc: "Concluiu o primeiro curso", color: "from-orange-500 to-red-500" },
  { icon: Flame, title: "Streak 7 dias", desc: "Estudou 7 dias seguidos", color: "from-orange-400 to-yellow-500" },
  { icon: Lightbulb, title: "Idealizador", desc: "Compartilhou 5 insights", color: "from-yellow-400 to-amber-500" },
  { icon: Target, title: "Desafiante", desc: "Venceu 5 desafios", color: "from-pink-500 to-purple-500" },
];

const recentActivity = [
  { type: "course", title: "Completou módulo 3 de Growth Marketing", time: "Há 2 horas", xp: 50 },
  { type: "challenge", title: "Venceu o desafio semanal de Vendas", time: "Há 1 dia", xp: 100 },
  { type: "streak", title: "Manteve streak de 15 dias", time: "Há 2 dias", xp: 25 },
  { type: "connection", title: "Conectou com 3 novos membros", time: "Há 3 dias", xp: 15 },
];

const upcomingContent = [
  { title: "Live: Pitch para Investidores", time: "Hoje, 19h", type: "live" },
  { title: "Workshop de Negociação", time: "Amanhã, 14h", type: "workshop" },
  { title: "Prazo: Desafio de Copy", time: "Em 3 dias", type: "deadline" },
];

const certificates = [
  { 
    title: "Growth Marketing Fundamentals", 
    issuer: "MUNDU Academy", 
    date: "Dez 2024",
    hours: 12,
    credential: "MND-2024-001234",
    type: "course"
  },
  { 
    title: "Vendas B2B - Predictable Revenue", 
    issuer: "MUNDU x G4 Educação", 
    date: "Nov 2024",
    hours: 8,
    credential: "MND-2024-001198",
    type: "course"
  },
  { 
    title: "Liderança na Prática", 
    issuer: "MUNDU Academy", 
    date: "Out 2024",
    hours: 6,
    credential: "MND-2024-001056",
    type: "course"
  },
];

// Certificados de trilhas concluídas
const trilhaCertificates = [
  {
    title: "Líder de Vendas B2B",
    issuer: "MUNDU Academy",
    date: "Jan 2025",
    hours: 32,
    credential: "TRL-2025-000042",
    type: "trilha",
    modules: 4,
    xpTotal: 3200
  },
];

function ProfileContent() {
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();
  const [salomaoOpen, setSalomaoOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<{
    title: string;
    issuer: string;
    date: string;
    hours: number;
    credential: string;
    type: "course" | "trilha";
    modules?: number;
    xpTotal?: number;
    userName?: string;
  } | null>(null);

  const openCertificateModal = (cert: typeof selectedCertificate) => {
    if (cert) {
      setSelectedCertificate({ ...cert, userName: "João da Silva" });
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <SalomaoPopup isOpen={salomaoOpen} onClose={() => setSalomaoOpen(false)} />
      <SalomaoTrigger onClick={() => setSalomaoOpen(!salomaoOpen)} />
      <CertificateModal 
        isOpen={!!selectedCertificate} 
        onClose={() => setSelectedCertificate(null)} 
        certificate={selectedCertificate}
      />
      <SalomaoTrigger onClick={() => setSalomaoOpen(!salomaoOpen)} />

      <div
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopHeader />

        <main className="px-4 md:px-8 py-4 md:py-6 space-y-4 md:space-y-8 pb-20 md:pb-6">
          {/* Profile Header */}
          <section className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-secondary/20 bg-gradient-to-br from-background via-secondary/5 to-background">
            {/* Cover Background */}
            <div className="h-24 sm:h-32 md:h-40 bg-gradient-to-r from-primary/20 via-secondary/15 to-primary/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>

            {/* Profile Info */}
            <div className="px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 -mt-12 sm:-mt-16 md:-mt-20 relative z-10">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 md:gap-6 sm:items-end">
                {/* Avatar */}
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex-shrink-0 relative"
                >
                  <div className="h-20 w-20 sm:h-28 sm:w-28 md:h-36 md:w-36 rounded-xl sm:rounded-2xl border-3 sm:border-4 border-background bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl sm:text-4xl md:text-5xl font-bold text-white shadow-2xl shadow-primary/30">
                    JD
                  </div>
                  <div className="absolute -bottom-1 -right-1 sm:bottom-0 sm:right-0 sm:translate-x-1 sm:translate-y-1 h-7 w-7 sm:h-9 sm:w-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 sm:border-3 border-background flex items-center justify-center shadow-lg">
                    <Crown className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                  </div>
                </motion.div>

                {/* User Info */}
                <div className="flex-1 min-w-0 py-1 sm:py-2">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-foreground truncate">João da Silva</h1>
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                  </div>
                  <p className="text-foreground-muted flex items-center flex-wrap gap-1.5 sm:gap-2 mt-1 sm:mt-1.5 text-xs sm:text-sm">
                    <span>@joaosilva</span>
                    <span className="text-border hidden sm:inline">•</span>
                    <span className="flex items-center gap-1 sm:gap-1.5">
                      <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span className="hidden sm:inline">Membro desde</span> Jan 2024
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-2 sm:mt-4">
                    <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] sm:text-xs font-medium flex items-center gap-1 sm:gap-1.5 hover:bg-primary/15 transition-colors">
                      <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      Growth Hacker
                    </span>
                    <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] sm:text-xs font-medium flex items-center gap-1 sm:gap-1.5 hover:bg-secondary/15 transition-colors">
                      <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      Nível 5
                    </span>
                    <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] sm:text-xs font-medium flex items-center gap-1 sm:gap-1.5 hover:bg-orange-500/15 transition-colors">
                      <Flame className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      15 dias
                    </span>
                  </div>
                </div>

                {/* Edit Button */}
                <Link to="/perfil/editar" className="self-start sm:self-auto">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-all text-xs sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 shadow-lg shadow-secondary/30"
                  >
                    <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Editar Perfil</span>
                    <span className="sm:hidden">Editar</span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </section>

          {/* Tabs Navigation */}
          <Tabs defaultValue="perfil" className="w-full">
            <TabsList className="w-full justify-start bg-card border border-border/30 rounded-lg sm:rounded-xl p-0.5 sm:p-1 mb-4 sm:mb-6">
              <TabsTrigger value="perfil" className="flex-1 md:flex-none text-xs sm:text-sm py-2 sm:py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Meu Perfil
              </TabsTrigger>
              <TabsTrigger value="progresso" className="flex-1 md:flex-none text-xs sm:text-sm py-2 sm:py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Meu</span> Progresso
              </TabsTrigger>
            </TabsList>

            {/* Perfil Tab Content */}
            <TabsContent value="perfil" className="mt-0 space-y-4 sm:space-y-6">
              {/* Stats Grid */}
              <section className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-border/30 bg-gradient-to-br from-card to-secondary/5 hover:border-secondary/40 transition-all hover:shadow-xl hover:shadow-secondary/10 group cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2 sm:mb-3">
                      <div className={`h-9 w-9 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl ${stat.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <stat.icon className={`h-4 w-4 sm:h-6 sm:w-6 ${stat.color}`} />
                      </div>
                    </div>
                    <p className="text-xl sm:text-3xl font-bold text-foreground mb-0.5 sm:mb-1">{stat.value}</p>
                    <p className="text-[10px] sm:text-sm text-foreground-muted truncate">{stat.label}</p>
                  </motion.div>
                ))}
              </section>

              {/* Two Column Layout */}
          <div className="grid md:grid-cols-3 gap-3 sm:gap-6">
            {/* Left Column - Progress & Activity */}
            <div className="md:col-span-2 space-y-3 sm:space-y-6">
              {/* Progress Section */}
              <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-card p-3 sm:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-5">
                  <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
                    <Route className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                    Trilhas em Progresso
                  </h2>
                  <button className="text-xs sm:text-sm text-secondary hover:underline">Ver todas</button>
                </div>
                <div className="space-y-2.5 sm:space-y-5">
                  <div className="p-2.5 sm:p-4 rounded-lg sm:rounded-xl bg-secondary/5 border border-secondary/10">
                    <div className="flex justify-between mb-1.5 sm:mb-2">
                      <span className="text-xs sm:text-base font-medium text-foreground truncate">Growth Marketing</span>
                      <span className="text-xs sm:text-sm font-bold text-secondary flex-shrink-0 ml-2">65%</span>
                    </div>
                    <div className="h-1.5 sm:h-2.5 rounded-full bg-secondary/20 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "65%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" 
                      />
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 mt-1.5 sm:mt-3 text-[10px] sm:text-xs text-foreground-muted">
                      <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> 4h</span>
                      <span className="flex items-center gap-1"><Play className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> 8/12</span>
                    </div>
                  </div>
                  
                  <div className="p-2.5 sm:p-4 rounded-lg sm:rounded-xl bg-blue-500/5 border border-blue-500/10">
                    <div className="flex justify-between mb-1.5 sm:mb-2">
                      <span className="text-xs sm:text-base font-medium text-foreground truncate">Vendas B2B</span>
                      <span className="text-xs sm:text-sm font-bold text-blue-400 flex-shrink-0 ml-2">30%</span>
                    </div>
                    <div className="h-1.5 sm:h-2.5 rounded-full bg-blue-500/20 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "30%" }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" 
                      />
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 mt-1.5 sm:mt-3 text-[10px] sm:text-xs text-foreground-muted">
                      <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> 2h 45m</span>
                      <span className="flex items-center gap-1"><Play className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> 3/10</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Activity */}
              <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-gradient-to-br from-card to-secondary/5 p-3 sm:p-6">
                <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-5">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                  Atividade Recente
                </h2>
                <div className="space-y-1.5 sm:space-y-3">
                  {recentActivity.slice(0, 3).map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg sm:rounded-xl bg-background/50 border border-border/20 hover:border-secondary/30 transition-all cursor-pointer"
                    >
                      <div className={cn(
                        "h-8 w-8 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0",
                        activity.type === "course" && "bg-secondary/15",
                        activity.type === "challenge" && "bg-amber-500/15",
                        activity.type === "streak" && "bg-orange-500/15",
                        activity.type === "connection" && "bg-purple-500/15"
                      )}>
                        {activity.type === "course" && <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />}
                        {activity.type === "challenge" && <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />}
                        {activity.type === "streak" && <Flame className="h-4 w-4 sm:h-5 sm:w-5 text-orange-400" />}
                        {activity.type === "connection" && <Users className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] sm:text-sm font-medium text-foreground truncate">{activity.title}</p>
                        <p className="text-[9px] sm:text-xs text-foreground-muted mt-0.5">{activity.time}</p>
                      </div>
                      <span className={cn(
                        "text-[10px] sm:text-xs font-semibold px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg flex-shrink-0",
                        activity.type === "challenge" ? "text-amber-400 bg-amber-500/15" : "text-secondary bg-secondary/15"
                      )}>
                        +{activity.xp}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Achievements & Upcoming */}
            <div className="space-y-3 sm:space-y-6">
              {/* Achievements */}
              <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-card p-3 sm:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-5">
                  <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
                    <Medal className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />
                    Conquistas
                  </h2>
                  <span className="text-[10px] sm:text-xs text-foreground-muted bg-secondary/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">12/50</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {achievements.map((badge, index) => (
                    <motion.div
                      key={badge.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-2 sm:p-4 rounded-lg sm:rounded-xl bg-secondary/5 border border-secondary/10 text-center hover:border-secondary/30 transition-all cursor-pointer group"
                    >
                      <div className={`h-8 w-8 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center mx-auto mb-1.5 sm:mb-2 shadow-lg group-hover:shadow-xl transition-shadow`}>
                        <badge.icon className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <p className="font-medium text-foreground text-[10px] sm:text-sm truncate">{badge.title}</p>
                      <p className="text-[9px] sm:text-xs text-foreground-muted mt-0.5 truncate hidden sm:block">{badge.desc}</p>
                    </motion.div>
                  ))}
                </div>
                <button className="w-full mt-2 sm:mt-4 py-1.5 sm:py-2 text-xs sm:text-sm text-secondary hover:bg-secondary/10 rounded-lg sm:rounded-xl transition-colors">
                  Ver todas
                </button>
              </section>

              {/* Upcoming */}
              <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-gradient-to-br from-card to-secondary/5 p-3 sm:p-6">
                <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-5">
                  <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                  Próximos Eventos
                </h2>
                <div className="space-y-1.5 sm:space-y-3">
                  {upcomingContent.map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg sm:rounded-xl bg-background/50 border border-border/20 hover:border-secondary/30 transition-all cursor-pointer"
                    >
                      <div className={cn(
                        "h-8 w-8 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0",
                        item.type === "live" && "bg-red-500/20",
                        item.type === "workshop" && "bg-purple-500/20",
                        item.type === "deadline" && "bg-amber-500/20"
                      )}>
                        {item.type === "live" && <Radio className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />}
                        {item.type === "workshop" && <Award className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400" />}
                        {item.type === "deadline" && <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] sm:text-sm font-medium text-foreground truncate">{item.title}</p>
                        <p className="text-[9px] sm:text-xs text-foreground-muted mt-0.5">{item.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Skills Section */}
          <SkillsSection />

          {/* Networking Section */}
          <NetworkingSection />

          {/* Certificates Section */}
          <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-card p-3 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-3 sm:mb-5">
              <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
                <FileCheck className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
                Certificados
              </h2>
              <span className="text-[10px] sm:text-xs text-foreground-muted bg-secondary/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
                {certificates.length + trilhaCertificates.length}
              </span>
            </div>

            {/* Certificados de Trilhas */}
            {trilhaCertificates.length > 0 && (
              <div className="mb-3 sm:mb-6">
                <h3 className="text-xs sm:text-sm font-medium text-foreground-muted mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                  <Route className="h-3 w-3 sm:h-4 sm:w-4" />
                  Trilhas Concluídas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                  {trilhaCertificates.map((cert, index) => (
                    <motion.div
                      key={`trilha-${index}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-2.5 sm:p-4 rounded-lg sm:rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 hover:border-primary/50 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2 sm:mb-3">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                            <Route className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                          </div>
                          <div className="min-w-0">
                            <span className="px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-semibold bg-primary text-primary-foreground">
                              TRILHA
                            </span>
                            <h3 className="text-xs sm:text-sm font-semibold text-foreground truncate mt-0.5">{cert.title}</h3>
                          </div>
                        </div>
                        <div className="flex gap-0.5 sm:gap-1 flex-shrink-0">
                          <button 
                            onClick={() => openCertificateModal({ ...cert, type: "trilha" })}
                            className="h-6 w-6 sm:h-7 sm:w-7 rounded-md bg-primary/10 flex items-center justify-center text-foreground-muted hover:text-primary hover:bg-primary/20 transition-colors"
                          >
                            <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </button>
                          <button className="h-6 w-6 sm:h-7 sm:w-7 rounded-md bg-primary/10 flex items-center justify-center text-foreground-muted hover:text-primary hover:bg-primary/20 transition-colors hidden sm:flex">
                            <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-xs text-foreground-muted mb-1.5 sm:mb-2 truncate">{cert.issuer}</p>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-foreground-muted">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                          {cert.date}
                        </span>
                        <span className="flex items-center gap-1 text-primary font-medium">
                          <Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                          {cert.xpTotal.toLocaleString()}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Certificados de Cursos */}
            <div>
              <h3 className="text-xs sm:text-sm font-medium text-foreground-muted mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
                <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
                Cursos Concluídos
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                {certificates.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-2.5 sm:p-4 rounded-lg sm:rounded-xl border border-secondary/20 bg-gradient-to-br from-secondary/5 to-primary/5 hover:border-secondary/40 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2 sm:mb-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                          <Award className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs sm:text-sm font-semibold text-foreground truncate">{cert.title}</h3>
                          <p className="text-[10px] sm:text-xs text-foreground-muted truncate">{cert.issuer}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5 sm:gap-1 flex-shrink-0">
                        <button 
                          onClick={() => openCertificateModal({ ...cert, type: "course" })}
                          className="h-6 w-6 sm:h-7 sm:w-7 rounded-md bg-secondary/10 flex items-center justify-center text-foreground-muted hover:text-secondary hover:bg-secondary/20 transition-colors"
                        >
                          <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </button>
                        <button className="h-6 w-6 sm:h-7 sm:w-7 rounded-md bg-secondary/10 flex items-center justify-center text-foreground-muted hover:text-secondary hover:bg-secondary/20 transition-colors hidden sm:flex">
                          <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-foreground-muted">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                        {cert.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                        {cert.hours}h
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

            </TabsContent>

            {/* Progresso Tab Content */}
            <TabsContent value="progresso" className="mt-0">
              <ProgressSection />
            </TabsContent>
          </Tabs>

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
                isActive ? "text-primary" : "text-foreground-muted"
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

export default function ProfilePage() {
  return (
    <SidebarProvider>
      <ProfileContent />
    </SidebarProvider>
  );
}