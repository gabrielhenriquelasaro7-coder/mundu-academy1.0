import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SidebarProvider, useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/ao-vivo/MobileBottomNav";
import { TopHeader } from "@/components/layout/TopHeader";
import { Button } from "@/components/ui/button";
import { PostCard, type Post } from "@/components/networking/PostCard";
import { CommentModal } from "@/components/networking/CommentModal";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Calendar,
  Flame,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

// Mock user data
const mockUsers: Record<string, {
  id: string;
  name: string;
  initials: string;
  username: string;
  avatar: string;
  verified: boolean;
  bio: string;
  role: string;
  company: string;
  location: string;
  memberSince: string;
  level: number;
  levelName: string;
  xp: number;
  streak: number;
  trilhasConcluidas: number;
  certificados: number;
  conexoes: number;
  expertise: string[];
  achievements: { icon: string; title: string; color: string }[];
  trilhaAtual?: { nome: string; progresso: number; horasRestantes: string; modulos: string };
  isFollowing: boolean;
}> = {
  marinasantos: {
    id: "u1",
    name: "Marina Santos",
    initials: "MS",
    username: "marinasantos",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    verified: true,
    bio: "Apaixonada por liderança e desenvolvimento de equipes. Mentora na Mundu Academy com +15 anos de experiência em vendas B2B.",
    role: "Head de Vendas",
    company: "TechCorp Brasil",
    location: "São Paulo, Brasil",
    memberSince: "Mar 2023",
    level: 12,
    levelName: "Especialista",
    xp: 8450,
    streak: 45,
    trilhasConcluidas: 8,
    certificados: 12,
    conexoes: 892,
    expertise: ["Liderança", "Vendas B2B", "Negociação", "Gestão de Equipes"],
    achievements: [
      { icon: "crown", title: "Mestre em Liderança", color: "from-amber-400 to-orange-500" },
      { icon: "flame", title: "Streak 30 dias", color: "from-orange-400 to-red-500" },
      { icon: "users", title: "Mentor Ativo", color: "from-purple-400 to-pink-500" },
      { icon: "target", title: "10 Desafios", color: "from-emerald-400 to-teal-500" },
    ],
    trilhaAtual: { nome: "Gestão Estratégica", progresso: 72, horasRestantes: "6h", modulos: "7/10" },
    isFollowing: false,
  },
  carlosoliveira: {
    id: "u2",
    name: "Carlos Oliveira",
    initials: "CO",
    username: "carlosoliveira",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    verified: false,
    bio: "Product Manager apaixonado por criar produtos que impactam vidas. Estudando metodologias ágeis e gestão de produto.",
    role: "Product Manager",
    company: "StartupXYZ",
    location: "Rio de Janeiro, Brasil",
    memberSince: "Jan 2024",
    level: 7,
    levelName: "Estrategista",
    xp: 2450,
    streak: 12,
    trilhasConcluidas: 3,
    certificados: 5,
    conexoes: 234,
    expertise: ["Produto", "Metodologias Ágeis", "UX Research"],
    achievements: [
      { icon: "rocket", title: "Primeira Trilha", color: "from-blue-400 to-cyan-500" },
      { icon: "flame", title: "Streak 7 dias", color: "from-orange-400 to-red-500" },
    ],
    trilhaAtual: { nome: "Metodologias Ágeis", progresso: 45, horasRestantes: "8h", modulos: "4/9" },
    isFollowing: true,
  },
  anabeatriz: {
    id: "u3",
    name: "Ana Beatriz",
    initials: "AB",
    username: "anabeatriz",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    verified: true,
    bio: "CEO & Founder. Forbes Under 30. Ajudando empreendedores a escalar seus negócios através de mentorias e conteúdo.",
    role: "CEO & Founder",
    company: "TechStart",
    location: "Florianópolis, Brasil",
    memberSince: "Jun 2022",
    level: 18,
    levelName: "Visionário",
    xp: 24500,
    streak: 120,
    trilhasConcluidas: 15,
    certificados: 22,
    conexoes: 1247,
    expertise: ["Empreendedorismo", "Liderança", "Captação", "Scaling"],
    achievements: [
      { icon: "star", title: "Top Mentor", color: "from-amber-400 to-yellow-500" },
      { icon: "flame", title: "Streak 100 dias", color: "from-orange-400 to-red-500" },
      { icon: "graduation", title: "15 Trilhas", color: "from-emerald-400 to-green-500" },
      { icon: "users", title: "Influenciador", color: "from-purple-400 to-pink-500" },
    ],
    trilhaAtual: { nome: "Captação Série A", progresso: 88, horasRestantes: "2h", modulos: "8/9" },
    isFollowing: false,
  },
};

// Mock posts
const mockUserPosts: Record<string, Post[]> = {
  marinasantos: [
    {
      id: "p1",
      author: {
        id: "u1",
        name: "Marina Santos",
        username: "marinasantos",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        verified: true,
        role: "Head de Vendas",
      },
      content: "Acabei de concluir a trilha de Liderança Estratégica! 🎉\n\nO módulo sobre gestão de conflitos mudou completamente minha forma de lidar com situações difíceis no time.",
      createdAt: "2h",
      likes: 234,
      comments: 45,
      reposts: 12,
      isLiked: false,
      isReposted: false,
      isSaved: false,
    },
  ],
  carlosoliveira: [
    {
      id: "p3",
      author: {
        id: "u2",
        name: "Carlos Oliveira",
        username: "carlosoliveira",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        verified: false,
        role: "Product Manager",
      },
      content: "Alguém mais está fazendo a trilha de Metodologias Ágeis? Procurando parceiros para formar um grupo de estudo! 📚",
      createdAt: "4h",
      likes: 89,
      comments: 23,
      reposts: 5,
      isLiked: true,
      isReposted: false,
      isSaved: true,
    },
  ],
  anabeatriz: [
    {
      id: "p4",
      author: {
        id: "u3",
        name: "Ana Beatriz",
        username: "anabeatriz",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
        verified: true,
        role: "CEO @ TechStart",
      },
      content: "A live sobre Inteligência Emocional foi incrível! 🧠\n\nInsights que vão mudar como você lidera sua equipe.",
      createdAt: "6h",
      likes: 567,
      comments: 89,
      reposts: 45,
      isLiked: false,
      isReposted: true,
      isSaved: false,
    },
  ],
};


function formatNumber(num: number) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

function NetworkingProfileContent() {
  const { username } = useParams<{ username: string }>();
  const { sidebarWidth, isMobile } = useSidebarContext();
  const [commentModalOpen, setCommentModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const user = username ? mockUsers[username] : null;
  const userPosts = username ? mockUserPosts[username] || [] : [];
  const [posts, setPosts] = useState<Post[]>(userPosts);
  const [isFollowing, setIsFollowing] = useState(user?.isFollowing || false);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Usuário não encontrado</h1>
          <p className="text-muted-foreground mb-4">O perfil que você procura não existe.</p>
          <Link to="/networking">
            <Button>Voltar ao Networking</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast.success(isFollowing ? `Deixou de seguir ${user.name}` : `Agora você segue ${user.name}`);
  };

  const handleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    );
  };

  const handleComment = (id: string) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      setSelectedPost(post);
      setCommentModalOpen(true);
    }
  };

  const handleSubmitComment = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: post.comments + 1 } : post
      )
    );
    toast.success("Resposta publicada!");
  };

  const handleRepost = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, isReposted: !post.isReposted, reposts: post.isReposted ? post.reposts - 1 : post.reposts + 1 }
          : post
      )
    );
  };

  const handleSave = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, isSaved: !post.isSaved } : post
      )
    );
  };


  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />

      <div
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <TopHeader />

        <main className="px-4 md:px-8 py-4 md:py-6 space-y-6 pb-20 md:pb-6">
          {/* Back Link */}
          <Link 
            to="/networking" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Networking
          </Link>

          {/* Profile Header */}
          <section className="relative overflow-hidden rounded-2xl border border-secondary/20 bg-gradient-to-br from-background via-secondary/5 to-background">
            {/* Cover Background */}
            <div className="h-32 md:h-40 bg-gradient-to-r from-primary/20 via-secondary/15 to-primary/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>

            {/* Profile Info */}
            <div className="px-6 md:px-8 pb-6 -mt-16 md:-mt-20 relative z-10">
              <div className="flex flex-col md:flex-row gap-5 md:gap-6 md:items-end">
                {/* Avatar */}
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex-shrink-0 relative"
                >
                  <div className="h-28 w-28 md:h-36 md:w-36 rounded-2xl border-4 border-background bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl md:text-5xl font-bold text-white shadow-2xl shadow-primary/30 overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      user.initials
                    )}
                  </div>
                </motion.div>

                {/* User Info */}
                <div className="flex-1 min-w-0 py-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground truncate">{user.name}</h1>
                  <p className="text-muted-foreground flex flex-wrap items-center gap-2 mt-1.5 text-sm">
                    <span>@{user.username}</span>
                    <span className="text-border">•</span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {user.role} @ {user.company}
                    </span>
                    <span className="text-border">•</span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {user.location}
                    </span>
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-sm text-muted-foreground">
                      <strong className="text-foreground">{formatNumber(user.conexoes)}</strong> conexões
                    </span>
                    <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-medium flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      Membro desde {user.memberSince}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-start md:self-auto">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleFollow}
                    className={`px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg transition-all ${
                      isFollowing
                        ? "bg-secondary/20 border border-secondary/30 text-secondary hover:bg-secondary/30"
                        : "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 shadow-secondary/30"
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    {isFollowing ? "Conectado" : "Conectar"}
                  </motion.button>
                  <Button variant="outline" size="icon" className="rounded-xl h-12 w-12">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Bio */}
              <p className="mt-5 text-foreground/90 max-w-2xl">{user.bio}</p>
            </div>
          </section>


          {/* Two Column Layout */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left Column - Publicações */}
            <div className="md:col-span-2 space-y-6">
              <section className="rounded-2xl border border-border/30 bg-card">
                <div className="p-5 border-b border-border/30">
                  <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-secondary" />
                    Publicações Recentes
                  </h2>
                </div>
                {posts.length > 0 ? (
                  posts.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      onLike={handleLike}
                      onComment={handleComment}
                      onRepost={handleRepost}
                      onSave={handleSave}
                    />
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>Nenhuma publicação ainda.</p>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              {/* Conquistas */}
              <section className="rounded-xl border border-border/30 bg-card p-5">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                  <Trophy className="h-4 w-4 text-amber-400" />
                  Conquistas
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {user.achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.03 }}
                      className="relative p-3 rounded-lg bg-gradient-to-br from-card to-secondary/5 border border-border/30 text-center cursor-pointer hover:border-secondary/40 transition-all"
                    >
                      <div className={`h-9 w-9 mx-auto rounded-lg bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-1.5 shadow-md`}>
                        {achievement.icon === "crown" && <Trophy className="h-4 w-4 text-white" />}
                        {achievement.icon === "flame" && <Flame className="h-4 w-4 text-white" />}
                        {achievement.icon === "users" && <Users className="h-4 w-4 text-white" />}
                        {achievement.icon === "target" && <Target className="h-4 w-4 text-white" />}
                        {achievement.icon === "rocket" && <Zap className="h-4 w-4 text-white" />}
                        {achievement.icon === "star" && <Sparkles className="h-4 w-4 text-white" />}
                        {achievement.icon === "graduation" && <GraduationCap className="h-4 w-4 text-white" />}
                      </div>
                      <p className="text-[11px] font-medium text-foreground leading-tight">{achievement.title}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Expertise */}
              <section className="rounded-xl border border-border/30 bg-card p-5">
                <h2 className="text-base font-semibold text-foreground flex items-center gap-2 mb-4">
                  <BookOpen className="h-4 w-4 text-secondary" />
                  Áreas de Expertise
                </h2>
                <div className="flex flex-wrap gap-2">
                  {user.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>

        {isMobile && <MobileBottomNav />}
      </div>

      <CommentModal
        post={selectedPost}
        open={commentModalOpen}
        onOpenChange={setCommentModalOpen}
        onSubmit={handleSubmitComment}
      />
    </div>
  );
}

export default function NetworkingProfile() {
  return (
    <SidebarProvider>
      <NetworkingProfileContent />
    </SidebarProvider>
  );
}
