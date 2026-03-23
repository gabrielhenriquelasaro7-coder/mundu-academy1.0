import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Image,
  Film,
  Smile,
  MapPin,
  X,
  Globe,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface CreatePostBoxProps {
  onPost: (content: string, media: { type: "image" | "video"; url: string }[]) => void;
}

export function CreatePostBox({ onPost }: CreatePostBoxProps) {
  const [content, setContent] = useState("");
  const [media, setMedia] = useState<{ type: "image" | "video"; url: string }[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const maxLength = 280;
  const remaining = maxLength - content.length;
  const progress = (content.length / maxLength) * 100;

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleVideoUpload = () => {
    videoInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const files = e.target.files;
    if (files && files.length > 0) {
      // Simulating upload - in real app would upload to storage
      const newMedia = Array.from(files).map((file) => ({
        type,
        url: URL.createObjectURL(file),
      }));
      setMedia((prev) => [...prev, ...newMedia].slice(0, 4));
    }
  };

  const removeMedia = (index: number) => {
    setMedia((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (content.trim() || media.length > 0) {
      onPost(content, media);
      setContent("");
      setMedia([]);
      setIsFocused(false);
    }
  };

  return (
    <div className="border-b border-border p-4">
      <div className="flex gap-3">
        <Avatar className="h-10 w-10 ring-2 ring-primary/20">
          <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
          <AvatarFallback className="bg-primary/20 text-primary">VC</AvatarFallback>
        </Avatar>

        <div className="flex-1">
          {/* Audience selector */}
          <AnimatePresence>
            {isFocused && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-2"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full text-primary border-primary/30 hover:bg-primary/10 gap-1 text-xs"
                >
                  <Globe className="h-3 w-3" />
                  Todos podem ver
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <Textarea
            placeholder="O que está acontecendo?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsFocused(true)}
            className="min-h-[60px] border-none bg-transparent resize-none text-lg placeholder:text-muted-foreground focus-visible:ring-0 p-0"
            maxLength={maxLength}
          />

          {/* Media preview */}
          <AnimatePresence>
            {media.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`mt-3 grid gap-2 ${
                  media.length === 1 ? "grid-cols-1" : "grid-cols-2"
                }`}
              >
                {media.map((item, idx) => (
                  <div key={idx} className="relative rounded-xl overflow-hidden">
                    {item.type === "image" ? (
                      <img
                        src={item.url}
                        alt="Upload preview"
                        className="w-full h-40 object-cover"
                      />
                    ) : (
                      <video src={item.url} className="w-full h-40 object-cover" />
                    )}
                    <Button
                      variant="secondary"
                      size="icon"
                      className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/70 hover:bg-black/90"
                      onClick={() => removeMedia(idx)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Divider and actions */}
          <AnimatePresence>
            {(isFocused || content || media.length > 0) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="border-t border-border mt-3 pt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                      onClick={handleImageUpload}
                      disabled={media.length >= 4}
                    >
                      <Image className="h-5 w-5" />
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleFileChange(e, "image")}
                    />

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                      onClick={handleVideoUpload}
                      disabled={media.length >= 4}
                    >
                      <Film className="h-5 w-5" />
                    </Button>
                    <input
                      ref={videoInputRef}
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(e, "video")}
                    />

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                    >
                      <Smile className="h-5 w-5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full text-primary hover:bg-primary/10"
                    >
                      <MapPin className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-3">
                    {content.length > 0 && (
                      <div className="flex items-center gap-2">
                        <div className="relative h-5 w-5">
                          <svg className="h-5 w-5 -rotate-90">
                            <circle
                              cx="10"
                              cy="10"
                              r="8"
                              fill="none"
                              stroke="hsl(var(--muted))"
                              strokeWidth="2"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="8"
                              fill="none"
                              stroke={
                                remaining < 0
                                  ? "hsl(var(--destructive))"
                                  : remaining < 20
                                  ? "hsl(var(--warning))"
                                  : "hsl(var(--primary))"
                              }
                              strokeWidth="2"
                              strokeDasharray={`${Math.min(progress, 100) * 0.5} 50`}
                            />
                          </svg>
                        </div>
                        {remaining < 20 && (
                          <span
                            className={`text-sm ${
                              remaining < 0 ? "text-destructive" : "text-warning"
                            }`}
                          >
                            {remaining}
                          </span>
                        )}
                      </div>
                    )}

                    <Button
                      onClick={handleSubmit}
                      disabled={(!content.trim() && media.length === 0) || remaining < 0}
                      className="rounded-full px-5 font-semibold"
                    >
                      Postar
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
