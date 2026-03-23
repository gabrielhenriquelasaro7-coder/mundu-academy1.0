import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  Bookmark,
  MoreHorizontal,
  BadgeCheck,
  Play,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
    role?: string;
  };
  content: string;
  media?: {
    type: "image" | "video";
    url: string;
    thumbnail?: string;
  }[];
  createdAt: string;
  likes: number;
  comments: number;
  reposts: number;
  isLiked: boolean;
  isReposted: boolean;
  isSaved: boolean;
}

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
  onComment: (id: string) => void;
  onRepost: (id: string) => void;
  onSave: (id: string) => void;
}

export function PostCard({ post, onLike, onComment, onRepost, onSave }: PostCardProps) {
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-border p-4 hover:bg-muted/30 transition-colors cursor-pointer"
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <Link to={`/networking/${post.author.username}`} onClick={(e) => e.stopPropagation()}>
          <Avatar className="h-10 w-10 flex-shrink-0 hover:opacity-80 transition-opacity">
            <AvatarImage src={post.author.avatar} alt={post.author.name} className="object-cover" />
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
              {post.author.name.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 min-w-0">
              <Link
                to={`/networking/${post.author.username}`}
                onClick={(e) => e.stopPropagation()}
                className="font-semibold text-foreground truncate hover:underline"
              >
                {post.author.name}
              </Link>
              {post.author.verified && (
                <BadgeCheck className="h-4 w-4 text-primary flex-shrink-0" />
              )}
              <Link
                to={`/networking/${post.author.username}`}
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground truncate hover:underline"
              >
                @{post.author.username}
              </Link>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground text-sm">
                {post.createdAt}
              </span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Silenciar @{post.author.username}</DropdownMenuItem>
                <DropdownMenuItem>Bloquear @{post.author.username}</DropdownMenuItem>
                <DropdownMenuItem className="text-destructive">Denunciar post</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Role badge */}
          {post.author.role && (
            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              {post.author.role}
            </span>
          )}

          {/* Post content */}
          <p className="mt-2 text-foreground whitespace-pre-wrap break-words">
            {post.content}
          </p>

          {/* Media */}
          {post.media && post.media.length > 0 && (
            <div
              className={`mt-3 grid gap-2 rounded-xl overflow-hidden ${
                post.media.length === 1
                  ? "grid-cols-1"
                  : post.media.length === 2
                  ? "grid-cols-2"
                  : post.media.length === 3
                  ? "grid-cols-2"
                  : "grid-cols-2"
              }`}
            >
              {post.media.map((item, idx) => (
                <div
                  key={idx}
                  className={`relative ${
                    post.media!.length === 3 && idx === 0 ? "row-span-2" : ""
                  }`}
                >
                  {item.type === "image" ? (
                    <img
                      src={item.url}
                      alt="Post media"
                      className="w-full h-full object-cover rounded-xl max-h-[400px]"
                    />
                  ) : (
                    <div className="relative">
                      {isPlaying === item.url ? (
                        <video
                          src={item.url}
                          className="w-full rounded-xl max-h-[400px]"
                          controls
                          autoPlay
                        />
                      ) : (
                        <div
                          className="relative cursor-pointer group"
                          onClick={() => setIsPlaying(item.url)}
                        >
                          <img
                            src={item.thumbnail || item.url}
                            alt="Video thumbnail"
                            className="w-full rounded-xl max-h-[400px] object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                            <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                              <Play className="h-8 w-8 text-primary-foreground ml-1" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Actions - compacto estilo LinkedIn/Twitter */}
          <div className="flex items-center gap-4 mt-2 text-muted-foreground">
            <button
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onComment(post.id);
              }}
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-xs">{formatNumber(post.comments)}</span>
            </button>

            <button
              className={`flex items-center gap-1.5 transition-colors ${
                post.isReposted ? "text-secondary" : "hover:text-secondary"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onRepost(post.id);
              }}
            >
              <Repeat2 className="h-4 w-4" />
              <span className="text-xs">{formatNumber(post.reposts)}</span>
            </button>

            <button
              className={`flex items-center gap-1.5 transition-colors ${
                post.isLiked ? "text-red-500" : "hover:text-red-500"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onLike(post.id);
              }}
            >
              <Heart className={`h-4 w-4 ${post.isLiked ? "fill-current" : ""}`} />
              <span className="text-xs">{formatNumber(post.likes)}</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                className={`transition-colors ${
                  post.isSaved ? "text-primary" : "hover:text-primary"
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSave(post.id);
                }}
              >
                <Bookmark className={`h-4 w-4 ${post.isSaved ? "fill-current" : ""}`} />
              </button>

              <button className="hover:text-primary transition-colors">
                <Share className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
