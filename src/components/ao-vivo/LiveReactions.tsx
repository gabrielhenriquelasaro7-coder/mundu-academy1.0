import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Reaction {
  id: number;
  emoji: string;
  x: number;
}

const reactionEmojis = ["👏", "🔥", "❤️", "🚀", "💡"];

export const LiveReactions = () => {
  const [reactions, setReactions] = useState<Reaction[]>([]);

  const addReaction = useCallback((emoji: string) => {
    const newReaction: Reaction = {
      id: Date.now() + Math.random(),
      emoji,
      x: Math.random() * 80 + 10, // Random position between 10-90%
    };

    setReactions((prev) => [...prev, newReaction]);

    // Remove reaction after animation completes
    setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== newReaction.id));
    }, 2000);
  }, []);

  return (
    <div className="relative">
      {/* Floating reactions container */}
      <div className="absolute bottom-full left-0 right-0 h-32 pointer-events-none overflow-hidden">
        <AnimatePresence>
          {reactions.map((reaction) => (
            <motion.div
              key={reaction.id}
              initial={{ opacity: 1, y: 0, scale: 0.5 }}
              animate={{ opacity: 0, y: -120, scale: 1.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute bottom-0 text-2xl"
              style={{ left: `${reaction.x}%` }}
            >
              {reaction.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Reaction buttons */}
      <div className="flex items-center gap-2">
        {reactionEmojis.map((emoji) => (
          <Button
            key={emoji}
            variant="ghost"
            size="sm"
            className="h-9 w-9 p-0 text-lg hover:scale-125 transition-transform hover:bg-primary/10"
            onClick={() => addReaction(emoji)}
          >
            {emoji}
          </Button>
        ))}
      </div>
    </div>
  );
};
