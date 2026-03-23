import { useState } from "react";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { useSidebarContext } from "@/contexts/SidebarContext";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/ao-vivo/MobileBottomNav";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PostCard, type Post } from "@/components/networking/PostCard";
import { CreatePostBox } from "@/components/networking/CreatePostBox";
import { UserSuggestionCard, type UserSuggestion } from "@/components/networking/UserSuggestionCard";
import { TrendingTopics } from "@/components/networking/TrendingTopics";
import { CommentModal } from "@/components/networking/CommentModal";
import { Search, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Mock data
const initialPosts: Post[] = [
  {
    id: "1",
    author: {
      id: "u1",
      name: "Marina Santos",
      username: "marinasantos",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      verified: true,
      role: "Head de Vendas",
    },
    content: "Acabei de concluir a trilha de Liderança Estratégica na @MunduAcademy! 🎉\n\nDica: O módulo sobre gestão de conflitos mudou completamente minha forma de lidar com situações difíceis no time.\n\n#Liderança #DesenvolvimentoPessoal",
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
      },
    ],
    createdAt: "2h",
    likes: 234,
    comments: 45,
    reposts: 12,
    isLiked: false,
    isReposted: false,
    isSaved: false,
  },
  {
    id: "2",
    author: {
      id: "u2",
      name: "Carlos Oliveira",
      username: "carlosoliveira",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      verified: false,
      role: "Product Manager",
    },
    content: "Alguém mais está fazendo a trilha de Metodologias Ágeis? Procurando parceiros para formar um grupo de estudo! 📚\n\nComente aqui se tiver interesse! 👇",
    createdAt: "4h",
    likes: 89,
    comments: 23,
    reposts: 5,
    isLiked: true,
    isReposted: false,
    isSaved: true,
  },
  {
    id: "3",
    author: {
      id: "u3",
      name: "Ana Beatriz",
      username: "anabeatriz",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      verified: true,
      role: "CEO @ TechStart",
    },
    content: "A live de ontem sobre Inteligência Emocional foi incrível! 🧠\n\nGravação disponível para quem perdeu. O Salomão trouxe insights que vão mudar como você lidera sua equipe.",
    media: [
      {
        type: "video",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      },
    ],
    createdAt: "6h",
    likes: 567,
    comments: 89,
    reposts: 45,
    isLiked: false,
    isReposted: true,
    isSaved: false,
  },
  {
    id: "4",
    author: {
      id: "u4",
      name: "Roberto Silva",
      username: "robertosilva",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      verified: false,
    },
    content: "Meu progresso essa semana:\n\n✅ 3 módulos concluídos\n✅ 2 desafios semanais\n✅ 450 XP ganhos\n\nQuem mais está no grind? 💪",
    createdAt: "8h",
    likes: 156,
    comments: 34,
    reposts: 8,
    isLiked: false,
    isReposted: false,
    isSaved: false,
  },
  {
    id: "5",
    author: {
      id: "u5",
      name: "Juliana Costa",
      username: "julianacosta",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      verified: true,
      role: "Mentora Mundu",
    },
    content: "Novo artigo no blog: \"5 Técnicas de Negociação que Transformaram Minha Carreira\"\n\nLink nos comentários! 📝",
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800",
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800",
      },
    ],
    createdAt: "12h",
    likes: 423,
    comments: 67,
    reposts: 89,
    isLiked: true,
    isReposted: false,
    isSaved: true,
  },
];

const suggestedUsers: UserSuggestion[] = [
  {
    id: "s1",
    name: "Fernanda Lima",
    username: "fernandalima",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
    verified: true,
    bio: "VP de Marketing | Palestrante | Mentora na Mundu Academy",
    followers: 12500,
    mutualConnections: 8,
    isFollowing: false,
  },
  {
    id: "s2",
    name: "Pedro Henrique",
    username: "pedrohenrique",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100",
    verified: false,
    bio: "Tech Lead | Entusiasta de IA | Sempre aprendendo",
    followers: 3200,
    mutualConnections: 3,
    isFollowing: false,
  },
  {
    id: "s3",
    name: "Camila Rodrigues",
    username: "camilarodrigues",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100",
    verified: true,
    bio: "Founder @ StartupX | Forbes Under 30",
    followers: 45000,
    mutualConnections: 12,
    isFollowing: false,
  },
];

function NetworkingContent() {
  const { sidebarWidth, isMobile } = useSidebarContext();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [suggestions, setSuggestions] = useState<UserSuggestion[]>(suggestedUsers);
  const [activeTab, setActiveTab] = useState("para-voce");
  const [commentModalOpen, setCommentModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const handlePost = (content: string, media: { type: "image" | "video"; url: string }[]) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        id: "me",
        name: "Você",
        username: "voce",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
        verified: false,
      },
      content,
      media: media.length > 0 ? media : undefined,
      createdAt: "Agora",
      likes: 0,
      comments: 0,
      reposts: 0,
      isLiked: false,
      isReposted: false,
      isSaved: false,
    };
    setPosts((prev) => [newPost, ...prev]);
    toast.success("Post publicado com sucesso!");
  };

  const handleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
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

  const handleSubmitComment = (postId: string, comment: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );
    toast.success("Resposta publicada!");
  };

  const handleRepost = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              isReposted: !post.isReposted,
              reposts: post.isReposted ? post.reposts - 1 : post.reposts + 1,
            }
          : post
      )
    );
    toast.success("Repostado!");
  };

  const handleSave = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, isSaved: !post.isSaved } : post
      )
    );
    toast.success("Salvo nos favoritos!");
  };

  const handleFollow = (id: string) => {
    setSuggestions((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, isFollowing: !user.isFollowing } : user
      )
    );
    const user = suggestions.find((u) => u.id === id);
    if (user) {
      toast.success(
        user.isFollowing ? `Deixou de seguir ${user.name}` : `Agora você segue ${user.name}`
      );
    }
  };

  const handleDismissSuggestion = (id: string) => {
    setSuggestions((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />

      {/* Conteúdo acompanha a largura da sidebar (fixa) */}
      <div
        className="min-h-screen flex flex-col transition-all duration-300 min-w-0"
        style={{ marginLeft: `${sidebarWidth}px` }}
      >
        <main className="flex-1 flex pb-20 md:pb-0">
          {/* Main Feed */}
          <div className="flex-1 border-r border-border max-w-2xl">
            {/* Tabs minimalistas */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="sticky top-0 z-10 w-full bg-background/95 backdrop-blur-md border-b border-border rounded-none h-auto p-0">
                <TabsTrigger
                  value="para-voce"
                  className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 font-medium text-sm"
                >
                  Para você
                </TabsTrigger>
                <TabsTrigger
                  value="seguindo"
                  className="flex-1 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 font-medium text-sm"
                >
                  Seguindo
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Create Post */}
            <CreatePostBox onPost={handlePost} />

            {/* Feed */}
            <ScrollArea className="h-[calc(100vh-100px)]">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onRepost={handleRepost}
                  onSave={handleSave}
                />
              ))}
            </ScrollArea>
          </div>

          {/* Right Sidebar - Desktop Only */}
          {!isMobile && (
            <div className="w-80 p-4 space-y-4 hidden lg:block">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar"
                  className="pl-10 rounded-full bg-muted border-none"
                />
              </div>

              {/* Who to follow */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Quem seguir
                  </h3>
                </div>

                <div>
                  {suggestions.map((user) => (
                    <UserSuggestionCard
                      key={user.id}
                      user={user}
                      variant="compact"
                      onFollow={handleFollow}
                      onDismiss={handleDismissSuggestion}
                    />
                  ))}
                </div>

                <div className="p-4 border-t border-border">
                  <Button variant="link" className="text-primary p-0 h-auto font-normal">
                    Mostrar mais
                  </Button>
                </div>
              </div>

              {/* Trending */}
              <TrendingTopics />

              {/* Footer links */}
              <div className="text-xs text-muted-foreground space-x-2 px-4">
                <a href="#" className="hover:underline">Termos</a>
                <a href="#" className="hover:underline">Privacidade</a>
                <a href="#" className="hover:underline">Cookies</a>
                <span>© 2024 Mundu</span>
              </div>
            </div>
          )}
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

export default function Networking() {
  return (
    <SidebarProvider>
      <NetworkingContent />
    </SidebarProvider>
  );
}
