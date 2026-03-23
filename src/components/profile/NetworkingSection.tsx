import { motion } from "framer-motion";
import { 
  Users, 
  UserPlus, 
  MessageCircle, 
  Check,
  Sparkles,
  TrendingUp,
  Briefcase,
  Star
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Connection {
  id: string;
  name: string;
  avatar: string;
  role: string;
  company?: string;
  connectedAt: string;
  mutualConnections?: number;
}

interface SuggestedMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  company?: string;
  mutualConnections: number;
  skills: string[];
  isConnecting?: boolean;
  isConnected?: boolean;
}

const recentConnections: Connection[] = [
  { 
    id: "1", 
    name: "Ana Martins", 
    avatar: "AM", 
    role: "Head of Growth", 
    company: "TechCorp",
    connectedAt: "Há 2 dias",
    mutualConnections: 12
  },
  { 
    id: "2", 
    name: "Pedro Costa", 
    avatar: "PC", 
    role: "Founder", 
    company: "StartupABC",
    connectedAt: "Há 5 dias",
    mutualConnections: 8
  },
  { 
    id: "3", 
    name: "Julia Santos", 
    avatar: "JS", 
    role: "Product Manager", 
    company: "Scale Inc",
    connectedAt: "Há 1 semana",
    mutualConnections: 15
  },
  { 
    id: "4", 
    name: "Rafael Lima", 
    avatar: "RL", 
    role: "Sales Director", 
    company: "SalesForce",
    connectedAt: "Há 1 semana",
    mutualConnections: 6
  },
];

const suggestedMembers: SuggestedMember[] = [
  { 
    id: "1", 
    name: "Mariana Oliveira", 
    avatar: "MO", 
    role: "CMO", 
    company: "GrowthLab",
    mutualConnections: 23,
    skills: ["Marketing", "Growth"]
  },
  { 
    id: "2", 
    name: "Lucas Ferreira", 
    avatar: "LF", 
    role: "VP of Sales", 
    company: "ScaleUp",
    mutualConnections: 18,
    skills: ["Vendas", "B2B"]
  },
  { 
    id: "3", 
    name: "Camila Rodrigues", 
    avatar: "CR", 
    role: "Growth Lead", 
    company: "RocketStudio",
    mutualConnections: 15,
    skills: ["Growth", "Product"]
  },
  { 
    id: "4", 
    name: "Bruno Almeida", 
    avatar: "BA", 
    role: "Founder & CEO", 
    company: "VentureX",
    mutualConnections: 31,
    skills: ["Startup", "Leadership"]
  },
];

const avatarColors = [
  "from-primary to-secondary",
  "from-purple-500 to-pink-500",
  "from-blue-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
];

export function NetworkingSection() {
  const [suggestions, setSuggestions] = useState<SuggestedMember[]>(suggestedMembers);

  const handleConnect = (id: string) => {
    setSuggestions(prev => prev.map(m => 
      m.id === id ? { ...m, isConnecting: true } : m
    ));
    
    setTimeout(() => {
      setSuggestions(prev => prev.map(m => 
        m.id === id ? { ...m, isConnecting: false, isConnected: true } : m
      ));
    }, 1000);
  };

  return (
    <section className="rounded-xl sm:rounded-2xl border border-border/30 bg-card p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-6">
        <h2 className="text-sm sm:text-lg font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
          <Users className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
          Networking
        </h2>
        <span className="text-[10px] sm:text-xs text-foreground-muted bg-secondary/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
          156 conexões
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-3 sm:gap-6">
        {/* Recent Connections */}
        <div className="space-y-2 sm:space-y-4">
          <h3 className="text-xs sm:text-sm font-medium text-foreground flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-amber-400" />
            Conexões Recentes
          </h3>
          <div className="space-y-1.5 sm:space-y-3">
            {recentConnections.slice(0, 3).map((connection, index) => (
              <motion.div
                key={connection.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg sm:rounded-xl bg-secondary/5 border border-border/20 hover:border-secondary/40 transition-all cursor-pointer group"
              >
                <div className={cn(
                  "h-8 w-8 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center text-[10px] sm:text-sm font-bold text-white bg-gradient-to-br flex-shrink-0",
                  avatarColors[index % avatarColors.length]
                )}>
                  {connection.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-xs sm:text-sm truncate">{connection.name}</p>
                  <p className="text-[10px] sm:text-xs text-foreground-muted truncate">
                    {connection.role}
                  </p>
                </div>
                <button className="hidden sm:flex h-8 w-8 rounded-lg bg-secondary/10 items-center justify-center text-foreground-muted hover:text-secondary hover:bg-secondary/20 transition-all opacity-0 group-hover:opacity-100">
                  <MessageCircle className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
          <button className="w-full py-1.5 sm:py-2 text-xs sm:text-sm text-secondary hover:bg-secondary/10 rounded-lg sm:rounded-xl transition-colors">
            Ver todas
          </button>
        </div>

        {/* Suggested Members */}
        <div className="space-y-2 sm:space-y-4">
          <h3 className="text-xs sm:text-sm font-medium text-foreground flex items-center gap-1.5 sm:gap-2">
            <UserPlus className="h-3 w-3 sm:h-4 sm:w-4 text-secondary" />
            Sugestões
          </h3>
          <div className="space-y-1.5 sm:space-y-3">
            {suggestions.slice(0, 3).map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-br from-secondary/5 to-background border border-border/20 hover:border-secondary/40 transition-all"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={cn(
                    "h-8 w-8 sm:h-11 sm:w-11 rounded-lg sm:rounded-xl flex items-center justify-center text-[10px] sm:text-sm font-bold text-white bg-gradient-to-br flex-shrink-0",
                    avatarColors[(index + 2) % avatarColors.length]
                  )}>
                    {member.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-xs sm:text-sm truncate">{member.name}</p>
                    <p className="text-[10px] sm:text-xs text-foreground-muted truncate">
                      {member.role}
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => !member.isConnected && handleConnect(member.id)}
                    disabled={member.isConnecting || member.isConnected}
                    className={cn(
                      "px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-medium flex items-center gap-1 transition-all flex-shrink-0",
                      member.isConnected 
                        ? "bg-emerald-500/15 text-emerald-400" 
                        : "bg-secondary/15 text-secondary hover:bg-secondary/25"
                    )}
                  >
                    {member.isConnecting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-3 w-3 border-2 border-secondary/30 border-t-secondary rounded-full"
                      />
                    ) : member.isConnected ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <UserPlus className="h-3 w-3" />
                    )}
                    <span className="hidden sm:inline">
                      {member.isConnected ? "Conectado" : "Conectar"}
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
