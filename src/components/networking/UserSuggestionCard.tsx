import { useState } from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { BadgeCheck, X } from "lucide-react";

export interface UserSuggestion {
  id: string;
  name: string;
  username: string;
  avatar: string;
  verified: boolean;
  bio: string;
  followers: number;
  mutualConnections: number;
  isFollowing: boolean;
}

interface UserSuggestionCardProps {
  user: UserSuggestion;
  onFollow: (id: string) => void;
  onDismiss: (id: string) => void;
  variant?: "compact" | "full";
}

export function UserSuggestionCard({
  user,
  onFollow,
  onDismiss,
  variant = "full",
}: UserSuggestionCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors rounded-lg"
      >
        <Avatar className="h-10 w-10 flex-shrink-0">
          <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
          <AvatarFallback className="bg-primary/10 text-primary text-sm">
            {user.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-sm truncate">{user.name}</span>
            {user.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
          </div>
          <span className="text-muted-foreground text-sm">@{user.username}</span>
        </div>

        <Button
          size="sm"
          variant={user.isFollowing ? "outline" : "default"}
          className="rounded-full text-xs h-8"
          onClick={() => onFollow(user.id)}
        >
          {user.isFollowing ? "Seguindo" : "Seguir"}
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-card border border-border rounded-xl p-4 relative"
    >
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 h-7 w-7 rounded-full text-muted-foreground"
        onClick={() => onDismiss(user.id)}
      >
        <X className="h-4 w-4" />
      </Button>

      <div className="flex flex-col items-center text-center">
        <Avatar className="h-16 w-16">
          <AvatarImage src={user.avatar} alt={user.name} className="object-cover" />
          <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
            {user.name.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="mt-3">
          <div className="flex items-center justify-center gap-1">
            <span className="font-semibold">{user.name}</span>
            {user.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
          </div>
          <span className="text-muted-foreground text-sm">@{user.username}</span>
        </div>

        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{user.bio}</p>

        <div className="flex items-center gap-4 mt-3 text-sm">
          <span>
            <span className="font-semibold text-foreground">
              {formatNumber(user.followers)}
            </span>{" "}
            <span className="text-muted-foreground">seguidores</span>
          </span>
          {user.mutualConnections > 0 && (
            <span className="text-muted-foreground">
              {user.mutualConnections} em comum
            </span>
          )}
        </div>

        <Button
          className="w-full mt-4 rounded-full font-semibold"
          variant={user.isFollowing ? "outline" : "default"}
          onClick={() => onFollow(user.id)}
        >
          {user.isFollowing ? "Seguindo" : "Seguir"}
        </Button>
      </div>
    </motion.div>
  );
}
