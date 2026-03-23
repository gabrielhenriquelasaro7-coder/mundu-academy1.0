import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  BookOpen,
  Route,
  Radio,
  Target,
  Shield,
  TrendingUp,
  Award,
  Users,
  Calendar,
  ExternalLink,
  Check,
  Lock,
  Briefcase,
  Mail,
  MapPin,
  Linkedin,
  Globe,
  ArrowLeft,
  Star,
  Crown,
  Sparkles,
  Save,
  User,
  AtSign,
  Building2,
  FileText,
  Pencil,
  Camera,
  Instagram,
  Zap,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { SalomaoPopup, SalomaoTrigger } from "@/components/home/SalomaoPopup";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { icon: Home, label: "Início", path: "/" },
  { icon: BookOpen, label: "Conteúdos", path: "/conteudos" },
  { icon: Route, label: "Trilhas", path: "/trilhas" },
  { icon: Radio, label: "Ao Vivo", path: "/ao-vivo" },
  { icon: Target, label: "Desafios", path: "/desafios" },
];

const reputationTiers = [
  { id: "member", name: "Membro", unlocked: true, icon: User, description: "Membro ativo da comunidade MUNDU" },
  { id: "contributor", name: "Contribuidor", unlocked: true, icon: Star, description: "Contribui com comentários e interações valiosas" },
  { id: "creator", name: "Creator", unlocked: false, icon: Sparkles, description: "Cria conteúdo original para a comunidade" },
  { id: "mentor", name: "Mentor", unlocked: false, icon: Crown, description: "Orienta e ajuda outros membros a crescerem" },
];

function EditProfileContent() {
  const location = useLocation();
  const { sidebarWidth } = useSidebarContext();
  const [salomaoOpen, setSalomaoOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "João da Silva",
    username: "joaosilva",
    role: "Growth Hacker",
    company: "Startup XYZ",
    email: "joao@email.com",
    location: "São Paulo, SP",
    linkedin: "joaosilva",
    instagram: "joaosilva",
    website: "",
    bio: "Apaixonado por growth marketing e vendas B2B. Sempre buscando novas formas de escalar negócios."
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setSaving(false);
    toast.success("Identidade atualizada com sucesso!", {
      description: "Suas alterações já estão visíveis para a comunidade."
    });
  };

  const currentTier = reputationTiers[1];
  const initials = formData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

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

        {/* Sticky Action Bar */}
        <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/30">
          <div className="px-4 md:px-8 py-4 flex items-center justify-between">
            <Link 
              to="/perfil" 
              className="flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors group"
            >
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <ArrowLeft className="w-4 h-4 text-primary" />
              </div>
              <span className="text-sm font-medium hidden sm:block">Voltar ao perfil</span>
            </Link>

            <div className="flex items-center gap-3">
              <AnimatePresence>
                {saving && (
                  <motion.span 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-primary"
                  >
                    Salvando alterações...
                  </motion.span>
                )}
              </AnimatePresence>
              <motion.button
                onClick={handleSave}
                disabled={saving}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all",
                  saving 
                    ? "bg-primary/20 text-primary" 
                    : "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
                )}
              >
                <Save className={cn("h-4 w-4", saving && "animate-pulse")} />
                {saving ? "Salvando..." : "Salvar Alterações"}
              </motion.button>
            </div>
          </div>
        </div>

        <main className="px-4 md:px-8 py-4 md:py-8 pb-20 md:pb-8">
          {/* Page Title */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">Editar Identidade</h1>
            <p className="text-sm md:text-base text-foreground-muted mt-1">Gerencie como você aparece para a comunidade MUNDU</p>
          </div>

          <div className="grid lg:grid-cols-[360px_1fr] xl:grid-cols-[420px_1fr] gap-6 md:gap-8">
            
            {/* Left Column - Live Preview */}
            <div className="lg:sticky lg:top-28 lg:self-start space-y-4 md:space-y-6 order-2 lg:order-1">
              {/* Preview Header */}
              <div className="flex items-center gap-2 text-xs text-foreground-muted uppercase tracking-wider font-medium">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                Preview em tempo real
              </div>

              {/* Identity Card Preview */}
              <motion.div 
                layout
                className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5"
              >
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-secondary/10 to-transparent rounded-tr-full" />
                
                {/* Cover gradient */}
                <div className="h-20 bg-gradient-to-r from-primary/30 via-secondary/20 to-primary/10 relative">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
                </div>

                <div className="px-6 pb-6 -mt-10 relative z-10">
                  {/* Avatar with edit button */}
                  <div className="flex items-end gap-4 mb-5">
                    <motion.div layout className="relative group">
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary via-primary to-secondary flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-primary/40 border-4 border-card">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={initials}
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                          >
                            {initials || "?"}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      {/* Camera button for photo change */}
                      <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors border-2 border-card">
                        <Camera className="h-3.5 w-3.5 text-white" />
                      </button>
                      {/* Level badge */}
                      <div className="absolute -top-1 -left-1 h-6 w-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-card flex items-center justify-center shadow-lg">
                        <currentTier.icon className="h-3 w-3 text-white" />
                      </div>
                    </motion.div>

                    <div className="flex-1 min-w-0 pb-1">
                      <div className="flex items-center gap-2">
                        <motion.h2 layout className="text-lg font-bold text-foreground truncate">
                          {formData.name || "Seu Nome"}
                        </motion.h2>
                        <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                      </div>
                      <motion.p layout className="text-foreground-muted text-sm">
                        @{formData.username || "username"}
                      </motion.p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="px-3 py-1.5 rounded-lg bg-primary/15 border border-primary/25 text-primary text-xs font-semibold flex items-center gap-1.5">
                      <Briefcase className="h-3 w-3" />
                      {formData.role || "Cargo"}
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-semibold flex items-center gap-1.5">
                      <currentTier.icon className="h-3 w-3" />
                      {currentTier.name}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="space-y-2.5 py-4 border-t border-border/30">
                    <div className="flex items-center gap-3 text-sm">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="text-foreground-muted">
                        {formData.company || "Empresa"} · {formData.location || "Localização"}
                      </span>
                    </div>
                    {formData.bio && (
                      <p className="text-sm text-foreground-muted leading-relaxed line-clamp-2">
                        {formData.bio}
                      </p>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-2 pt-4 border-t border-border/30">
                    {formData.email && (
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    {formData.linkedin && (
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                        <Linkedin className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    {formData.instagram && (
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                        <Instagram className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    {formData.website && (
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                        <Globe className="h-4 w-4 text-primary" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Reputation Progress - Improved with Tooltips */}
              <TooltipProvider delayDuration={200}>
                <div className="rounded-2xl border border-primary/20 bg-card p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-sm font-semibold text-foreground">Nível de Reputação</span>
                    </div>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">2 de 4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    {reputationTiers.map((tier, index) => (
                      <div key={tier.id} className="flex flex-col items-center" style={{ flex: 1 }}>
                        <div className="flex items-center w-full">
                          {index > 0 && (
                            <div className={cn(
                              "flex-1 h-0.5",
                              tier.unlocked ? "bg-primary" : "bg-border"
                            )} />
                          )}
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className={cn(
                                "h-12 w-12 rounded-xl flex items-center justify-center transition-all border-2 cursor-pointer hover:scale-105",
                                tier.unlocked 
                                  ? "bg-primary border-primary shadow-lg shadow-primary/30" 
                                  : "bg-card border-border hover:border-border/80"
                              )}>
                                <tier.icon className={cn(
                                  "h-5 w-5",
                                  tier.unlocked ? "text-white" : "text-muted-foreground"
                                )} />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent 
                              side="top" 
                              className="bg-card border border-primary/20 text-foreground px-3 py-2 max-w-[200px]"
                            >
                              <p className="font-semibold text-primary text-sm">{tier.name}</p>
                              <p className="text-xs text-foreground-muted mt-1">{tier.description}</p>
                              {!tier.unlocked && (
                                <p className="text-xs text-amber-500 mt-1 flex items-center gap-1">
                                  <Lock className="h-3 w-3" /> Bloqueado
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                          {index < reputationTiers.length - 1 && (
                            <div className={cn(
                              "flex-1 h-0.5",
                              reputationTiers[index + 1].unlocked ? "bg-primary" : "bg-border"
                            )} />
                          )}
                        </div>
                        <span 
                          className={cn(
                            "text-[10px] font-medium mt-2 text-center",
                            tier.unlocked ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          {tier.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </TooltipProvider>
            </div>

            {/* Right Column - Edit Forms */}
            <div className="space-y-4 md:space-y-6 order-1 lg:order-2">
              
              {/* Identity Section */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-primary/20 bg-card overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/30 bg-gradient-to-r from-primary/10 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Identidade</h3>
                        <p className="text-xs text-foreground-muted">Informações básicas do seu perfil</p>
                      </div>
                    </div>
                    <Pencil className="h-4 w-4 text-primary" />
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <User className="h-3.5 w-3.5 text-primary" />
                        Nome completo
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="w-full h-12 bg-background border border-border/50 rounded-xl px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-foreground-muted/50"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <AtSign className="h-3.5 w-3.5 text-primary" />
                        Username
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted text-sm">@</span>
                        <input
                          type="text"
                          value={formData.username}
                          onChange={(e) => handleChange("username", e.target.value)}
                          className="w-full h-12 bg-background border border-border/50 rounded-xl pl-8 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-foreground-muted/50"
                          placeholder="username"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Briefcase className="h-3.5 w-3.5 text-primary" />
                        Cargo / Função
                      </label>
                      <input
                        type="text"
                        value={formData.role}
                        onChange={(e) => handleChange("role", e.target.value)}
                        className="w-full h-12 bg-background border border-border/50 rounded-xl px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-foreground-muted/50"
                        placeholder="Ex: Product Manager"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                        <Building2 className="h-3.5 w-3.5 text-primary" />
                        Empresa
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        className="w-full h-12 bg-background border border-border/50 rounded-xl px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-foreground-muted/50"
                        placeholder="Onde você trabalha"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      Localização
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleChange("location", e.target.value)}
                      className="w-full h-12 bg-background border border-border/50 rounded-xl px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-foreground-muted/50"
                      placeholder="Cidade, Estado"
                    />
                  </div>
                </div>
              </motion.section>

              {/* Bio Section */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl border border-primary/20 bg-card overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/30 bg-gradient-to-r from-primary/10 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Sobre você</h3>
                        <p className="text-xs text-foreground-muted">Uma breve descrição da sua trajetória</p>
                      </div>
                    </div>
                    <Pencil className="h-4 w-4 text-primary" />
                  </div>
                </div>

                <div className="p-6">
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                    rows={4}
                    maxLength={280}
                    className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none placeholder:text-foreground-muted/50"
                    placeholder="Conte um pouco sobre você, sua experiência e o que te motiva..."
                  />
                  <div className="flex justify-end mt-2">
                    <span className={cn(
                      "text-xs",
                      formData.bio.length > 250 ? "text-amber-400" : "text-foreground-muted"
                    )}>
                      {formData.bio.length}/280
                    </span>
                  </div>
                </div>
              </motion.section>

              {/* Contact Section */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl border border-primary/20 bg-card overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/30 bg-gradient-to-r from-primary/10 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                        <Globe className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Contato e Links</h3>
                        <p className="text-xs text-foreground-muted">Formas de se conectar com você</p>
                      </div>
                    </div>
                    <Pencil className="h-4 w-4 text-primary" />
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Email */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border/30 hover:border-primary/30 transition-all group">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs text-foreground-muted font-medium">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="w-full bg-transparent text-foreground focus:outline-none placeholder:text-foreground-muted/50 text-sm"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border/30 hover:border-primary/30 transition-all group">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Linkedin className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs text-foreground-muted font-medium">LinkedIn</label>
                      <div className="flex items-center gap-1">
                        <span className="text-foreground-muted text-sm">linkedin.com/in/</span>
                        <input
                          type="text"
                          value={formData.linkedin}
                          onChange={(e) => handleChange("linkedin", e.target.value)}
                          className="flex-1 bg-transparent text-foreground focus:outline-none placeholder:text-foreground-muted/50 text-sm"
                          placeholder="seu-perfil"
                        />
                      </div>
                    </div>
                    {formData.linkedin && (
                      <a 
                        href={`https://linkedin.com/in/${formData.linkedin}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-foreground-muted hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {/* Instagram */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border/30 hover:border-primary/30 transition-all group">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Instagram className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs text-foreground-muted font-medium">Instagram</label>
                      <div className="flex items-center gap-1">
                        <span className="text-foreground-muted text-sm">@</span>
                        <input
                          type="text"
                          value={formData.instagram}
                          onChange={(e) => handleChange("instagram", e.target.value)}
                          className="flex-1 bg-transparent text-foreground focus:outline-none placeholder:text-foreground-muted/50 text-sm"
                          placeholder="seu-perfil"
                        />
                      </div>
                    </div>
                    {formData.instagram && (
                      <a 
                        href={`https://instagram.com/${formData.instagram}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-foreground-muted hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {/* Website */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border/30 hover:border-primary/30 transition-all group">
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                      <Globe className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs text-foreground-muted font-medium">Website</label>
                      <input
                        type="text"
                        value={formData.website}
                        onChange={(e) => handleChange("website", e.target.value)}
                        className="w-full bg-transparent text-foreground focus:outline-none placeholder:text-foreground-muted/50 text-sm"
                        placeholder="seusite.com"
                      />
                    </div>
                    {formData.website && (
                      <a 
                        href={`https://${formData.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-foreground-muted hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.section>

              {/* Stats Card - Improved */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-border/30 bg-gradient-to-r from-primary/10 to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Suas Estatísticas</h3>
                      <p className="text-xs text-foreground-muted">Seu progresso na comunidade</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-background border border-primary/20 hover:border-primary/40 transition-all group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                          <Zap className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-foreground">847</p>
                      <p className="text-xs text-foreground-muted mt-1">Pontos XP</p>
                    </div>
                    <div className="p-4 rounded-xl bg-background border border-primary/20 hover:border-primary/40 transition-all group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                          <Award className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-foreground">38</p>
                      <p className="text-xs text-foreground-muted mt-1">Contribuições</p>
                    </div>
                    <div className="p-4 rounded-xl bg-background border border-primary/20 hover:border-primary/40 transition-all group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                          <Users className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-foreground">124</p>
                      <p className="text-xs text-foreground-muted mt-1">Conexões</p>
                    </div>
                    <div className="p-4 rounded-xl bg-background border border-primary/20 hover:border-primary/40 transition-all group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                          <Trophy className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-primary">Top 15%</p>
                      <p className="text-xs text-foreground-muted mt-1">Ranking</p>
                    </div>
                  </div>
                </div>
              </motion.section>
            </div>
          </div>

          <div className="h-20" />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden items-center justify-around bg-background/95 backdrop-blur-lg border-t border-border/30 py-2 px-4">
        {navItems.slice(0, 5).map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                isActive ? "text-primary" : "text-foreground-muted"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default function EditProfile() {
  return (
    <SidebarProvider>
      <EditProfileContent />
    </SidebarProvider>
  );
}
