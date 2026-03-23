import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Globe,
  Camera,
  Save,
  Linkedin,
  Twitter,
  Instagram,
  Github,
  Palette,
  Sparkles,
  Circle,
  Square,
  Hexagon,
  Image,
  Check,
  X,
  AtSign,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const themeColors = [
  { name: "Verde", primary: "from-emerald-500 to-teal-500", color: "bg-emerald-500" },
  { name: "Roxo", primary: "from-purple-500 to-violet-600", color: "bg-purple-500" },
  { name: "Azul", primary: "from-blue-500 to-cyan-500", color: "bg-blue-500" },
  { name: "Laranja", primary: "from-orange-500 to-amber-500", color: "bg-orange-500" },
  { name: "Rosa", primary: "from-pink-500 to-rose-500", color: "bg-pink-500" },
  { name: "Vermelho", primary: "from-red-500 to-rose-600", color: "bg-red-500" },
  { name: "Amarelo", primary: "from-yellow-500 to-amber-400", color: "bg-yellow-500" },
  { name: "Ciano", primary: "from-cyan-500 to-sky-500", color: "bg-cyan-500" },
];

const backgroundPatterns = [
  { name: "Gradiente Sólido", type: "solid", preview: "bg-gradient-to-r from-primary/20 via-secondary/15 to-primary/10" },
  { name: "Ondas", type: "waves", preview: "bg-gradient-to-br from-primary/15 via-transparent to-secondary/15" },
  { name: "Mesh", type: "mesh", preview: "bg-gradient-to-tr from-primary/20 via-secondary/10 to-primary/15" },
  { name: "Aurora", type: "aurora", preview: "bg-gradient-to-r from-purple-500/15 via-pink-500/10 to-cyan-500/15" },
  { name: "Sunset", type: "sunset", preview: "bg-gradient-to-r from-orange-500/15 via-rose-500/10 to-purple-500/15" },
  { name: "Oceano", type: "ocean", preview: "bg-gradient-to-r from-blue-500/15 via-cyan-500/10 to-teal-500/15" },
];

const avatarStyles = [
  { name: "Quadrado", shape: "rounded-2xl", icon: Square },
  { name: "Círculo", shape: "rounded-full", icon: Circle },
  { name: "Hexágono", shape: "rounded-2xl", icon: Hexagon },
];

const avatarBorders = [
  { name: "Sem borda", border: "border-0", ring: "" },
  { name: "Simples", border: "border-4 border-background", ring: "" },
  { name: "Gradiente", border: "border-4 border-background", ring: "ring-2 ring-secondary/50" },
  { name: "Glow", border: "border-4 border-background", ring: "shadow-lg shadow-secondary/50" },
];

type TabType = "basic" | "professional" | "social" | "appearance";

const tabs: { id: TabType; label: string; icon?: React.ElementType }[] = [
  { id: "basic", label: "Básico" },
  { id: "professional", label: "Profissional" },
  { id: "social", label: "Redes Sociais" },
  { id: "appearance", label: "Aparência", icon: Palette },
];

export function EditProfileModal({ isOpen, onClose }: EditProfileModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("basic");
  
  const [formData, setFormData] = useState({
    name: "João da Silva",
    username: "joaosilva",
    email: "joao@email.com",
    phone: "+55 11 99999-9999",
    location: "São Paulo, SP",
    role: "Growth Hacker",
    company: "Startup XYZ",
    bio: "Apaixonado por growth marketing e vendas B2B. Sempre buscando novas formas de escalar negócios.",
    website: "joaosilva.com",
    linkedin: "joaosilva",
    twitter: "joaosilva",
    instagram: "joaosilva",
    github: "joaosilva",
  });

  const [appearance, setAppearance] = useState({
    themeColor: 0,
    backgroundPattern: 0,
    avatarShape: 0,
    avatarBorder: 1,
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAppearanceChange = (field: string, value: number) => {
    setAppearance(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onClose();
  };

  const selectedTheme = themeColors[appearance.themeColor];
  const selectedBackground = backgroundPatterns[appearance.backgroundPattern];
  const selectedShape = avatarStyles[appearance.avatarShape];
  const selectedBorder = avatarBorders[appearance.avatarBorder];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 gap-0 bg-background border-border/30 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Editar Perfil</h2>
          </div>
          <button 
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-secondary/10 flex items-center justify-center text-foreground-muted hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="flex gap-2 p-1 rounded-xl bg-secondary/5 border border-border/30">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "text-foreground-muted hover:text-foreground hover:bg-secondary/10"
                )}
              >
                {tab.icon && <tab.icon className="h-4 w-4" />}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 max-h-[60vh] overflow-y-auto">
          {/* Basic Tab */}
          {activeTab === "basic" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              {/* Avatar */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/5 border border-border/30">
                <div className="relative">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xl font-bold text-white">
                    JD
                  </div>
                  <button className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary flex items-center justify-center text-white shadow-lg hover:bg-primary/80 transition-colors">
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div>
                  <p className="font-medium text-foreground">Foto do Perfil</p>
                  <p className="text-sm text-foreground-muted">JPG, PNG ou GIF. Máximo 2MB.</p>
                </div>
              </div>

              {/* Form Fields */}
              <FormField
                icon={User}
                label="Nome Completo"
                value={formData.name}
                onChange={(v) => handleChange("name", v)}
              />
              <FormField
                icon={AtSign}
                label="Username"
                value={formData.username}
                onChange={(v) => handleChange("username", v)}
                prefix="@"
              />
              <FormField
                icon={Mail}
                label="Email"
                type="email"
                value={formData.email}
                onChange={(v) => handleChange("email", v)}
              />
              <FormField
                icon={Phone}
                label="Telefone"
                value={formData.phone}
                onChange={(v) => handleChange("phone", v)}
              />
              <FormField
                icon={MapPin}
                label="Localização"
                value={formData.location}
                onChange={(v) => handleChange("location", v)}
              />
            </motion.div>
          )}

          {/* Professional Tab */}
          {activeTab === "professional" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <FormField
                icon={Briefcase}
                label="Cargo"
                value={formData.role}
                onChange={(v) => handleChange("role", v)}
              />
              <FormField
                icon={Briefcase}
                label="Empresa"
                value={formData.company}
                onChange={(v) => handleChange("company", v)}
              />
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <User className="h-4 w-4 text-foreground-muted" />
                  Bio
                </label>
                <Textarea
                  value={formData.bio}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  className="bg-secondary/5 border-border/30 focus:border-primary min-h-[120px] rounded-xl resize-none"
                  placeholder="Conte um pouco sobre você..."
                />
              </div>
              <FormField
                icon={Globe}
                label="Website"
                value={formData.website}
                onChange={(v) => handleChange("website", v)}
                placeholder="seusite.com"
              />
            </motion.div>
          )}

          {/* Social Tab */}
          {activeTab === "social" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <SocialField
                icon={Linkedin}
                label="LinkedIn"
                prefix="linkedin.com/in/"
                value={formData.linkedin}
                onChange={(v) => handleChange("linkedin", v)}
              />
              <SocialField
                icon={Twitter}
                label="Twitter / X"
                prefix="@"
                value={formData.twitter}
                onChange={(v) => handleChange("twitter", v)}
              />
              <SocialField
                icon={Instagram}
                label="Instagram"
                prefix="@"
                value={formData.instagram}
                onChange={(v) => handleChange("instagram", v)}
              />
              <SocialField
                icon={Github}
                label="GitHub"
                prefix="github.com/"
                value={formData.github}
                onChange={(v) => handleChange("github", v)}
              />
            </motion.div>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Preview */}
              <div className="rounded-xl border border-border/30 overflow-hidden">
                <div className={cn("h-24 relative", selectedBackground.preview)}>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                </div>
                <div className="px-4 pb-4 -mt-10 relative z-10 flex items-end gap-3">
                  <div className={cn(
                    "h-16 w-16 flex items-center justify-center text-xl font-bold text-white bg-gradient-to-br",
                    selectedTheme.primary,
                    selectedShape.shape,
                    selectedBorder.border,
                    selectedBorder.ring
                  )}>
                    JD
                  </div>
                  <div className="pb-1">
                    <p className="font-semibold text-foreground">João da Silva</p>
                    <p className="text-sm text-foreground-muted">@joaosilva • Growth Hacker</p>
                  </div>
                </div>
              </div>

              {/* Theme Color */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Palette className="h-4 w-4 text-foreground-muted" />
                  Cor do Tema
                </label>
                <div className="flex gap-2">
                  {themeColors.map((color, index) => (
                    <motion.button
                      key={color.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAppearanceChange("themeColor", index)}
                      className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center transition-all",
                        color.color,
                        appearance.themeColor === index && "ring-2 ring-offset-2 ring-offset-background ring-white"
                      )}
                      title={color.name}
                    >
                      {appearance.themeColor === index && (
                        <Check className="h-5 w-5 text-white" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Background Pattern */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Image className="h-4 w-4 text-foreground-muted" />
                  Background do Perfil
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {backgroundPatterns.map((pattern, index) => (
                    <motion.button
                      key={pattern.name}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAppearanceChange("backgroundPattern", index)}
                      className={cn(
                        "h-14 rounded-xl border-2 transition-all relative overflow-hidden",
                        pattern.preview,
                        appearance.backgroundPattern === index 
                          ? "border-primary" 
                          : "border-border/30 hover:border-border/60"
                      )}
                    >
                      <span className="absolute bottom-1 left-2 text-[10px] font-medium text-foreground bg-background/80 px-1.5 py-0.5 rounded">
                        {pattern.name}
                      </span>
                      {appearance.backgroundPattern === index && (
                        <div className="absolute top-1 right-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Avatar Style */}
              <div className="grid grid-cols-2 gap-4">
                {/* Shape */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Sparkles className="h-4 w-4 text-foreground-muted" />
                    Formato
                  </label>
                  <div className="flex gap-2">
                    {avatarStyles.map((style, index) => (
                      <motion.button
                        key={style.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAppearanceChange("avatarShape", index)}
                        className={cn(
                          "flex-1 p-2.5 rounded-xl border-2 transition-all flex flex-col items-center gap-1.5",
                          appearance.avatarShape === index 
                            ? "border-primary bg-primary/10" 
                            : "border-border/30 hover:border-border/60"
                        )}
                      >
                        <div className={cn(
                          "h-8 w-8 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold text-white",
                          style.shape
                        )}>
                          JD
                        </div>
                        <span className="text-[10px] font-medium text-foreground">{style.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Border */}
                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Circle className="h-4 w-4 text-foreground-muted" />
                    Borda
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {avatarBorders.map((border, index) => (
                      <motion.button
                        key={border.name}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAppearanceChange("avatarBorder", index)}
                        className={cn(
                          "p-2 rounded-xl border-2 transition-all flex flex-col items-center gap-1",
                          appearance.avatarBorder === index 
                            ? "border-primary bg-primary/10" 
                            : "border-border/30 hover:border-border/60"
                        )}
                      >
                        <div className={cn(
                          "h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-white",
                          border.border,
                          border.ring
                        )}>
                          JD
                        </div>
                        <span className="text-[9px] font-medium text-foreground">{border.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border/30 bg-secondary/5">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border/50 text-foreground hover:bg-secondary/10 transition-colors text-sm font-medium"
          >
            Cancelar
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-medium flex items-center gap-2 shadow-lg shadow-primary/20"
          >
            <Save className="h-4 w-4" />
            Salvar Alterações
          </motion.button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Form Field Component
interface FormFieldProps {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  prefix?: string;
}

function FormField({ icon: Icon, label, value, onChange, type = "text", placeholder, prefix }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Icon className="h-4 w-4 text-foreground-muted" />
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted text-sm">
            {prefix}
          </span>
        )}
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "bg-secondary/5 border-border/30 focus:border-primary rounded-xl h-11",
            prefix && "pl-7"
          )}
        />
      </div>
    </div>
  );
}

// Social Field Component
interface SocialFieldProps {
  icon: React.ElementType;
  label: string;
  prefix: string;
  value: string;
  onChange: (value: string) => void;
}

function SocialField({ icon: Icon, label, prefix, value, onChange }: SocialFieldProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Icon className="h-4 w-4 text-foreground-muted" />
        {label}
      </label>
      <div className="flex">
        <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-border/30 bg-secondary/10 text-sm text-foreground-muted">
          {prefix}
        </span>
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-l-none rounded-r-xl bg-secondary/5 border-border/30 focus:border-primary h-11"
        />
      </div>
    </div>
  );
}
