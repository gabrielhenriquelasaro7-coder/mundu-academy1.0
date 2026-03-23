import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BadgeCheck, Image, Film, Smile } from "lucide-react";
import type { Post } from "./PostCard";

interface CommentModalProps {
  post: Post | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (postId: string, comment: string) => void;
}

export function CommentModal({ post, open, onOpenChange, onSubmit }: CommentModalProps) {
  const [comment, setComment] = useState("");

  if (!post) return null;

  const handleSubmit = () => {
    if (comment.trim()) {
      onSubmit(post.id, comment);
      setComment("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Responder</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Original post */}
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <Avatar className="h-10 w-10">
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback className="bg-primary/20 text-primary">
                  {post.author.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="w-0.5 flex-1 bg-border mt-2" />
            </div>

            <div className="flex-1 pb-4">
              <div className="flex items-center gap-1">
                <span className="font-semibold">{post.author.name}</span>
                {post.author.verified && (
                  <BadgeCheck className="h-4 w-4 text-primary" />
                )}
                <span className="text-muted-foreground">@{post.author.username}</span>
              </div>
              <p className="text-foreground mt-1">{post.content}</p>
              <p className="text-muted-foreground text-sm mt-2">
                Respondendo a{" "}
                <span className="text-primary">@{post.author.username}</span>
              </p>
            </div>
          </div>

          {/* Reply input */}
          <div className="flex gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
              <AvatarFallback className="bg-primary/20 text-primary">VC</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <Textarea
                placeholder="Poste sua resposta"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-[100px] border-none bg-transparent resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0 p-0"
              />

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                  >
                    <Image className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                  >
                    <Film className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                  >
                    <Smile className="h-5 w-5" />
                  </Button>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={!comment.trim()}
                  className="rounded-full px-5 font-semibold"
                >
                  Responder
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
