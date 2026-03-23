import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  SkipBack, 
  SkipForward,
  X,
  Clock,
  Eye,
  CheckCircle
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface Replay {
  id: string;
  titulo: string;
  instrutor: string;
  instrutorAvatar: string;
  data: string;
  duracao: string;
  visualizacoes: number;
  categoria: string;
  assistido: boolean;
  progresso: number;
}

interface ReplayPlayerModalProps {
  replay: Replay | null;
  open: boolean;
  onClose: () => void;
}

export function ReplayPlayerModal({ replay, open, onClose }: ReplayPlayerModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(replay?.progresso || 0);

  if (!replay) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-card border-border/50 overflow-hidden">
        {/* Video Player Area */}
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative group">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-20 h-20 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isPlaying ? (
                <Pause className="h-10 w-10 text-white" />
              ) : (
                <Play className="h-10 w-10 text-white ml-1" />
              )}
            </motion.button>
          </div>

          {/* Top Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">{replay.categoria}</Badge>
              {replay.assistido && (
                <Badge className="bg-primary/20 text-primary text-xs gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Assistido
                </Badge>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
            {/* Progress Bar */}
            <div className="mb-4">
              <Progress value={progress} className="h-1.5 cursor-pointer" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <SkipBack className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-white hover:bg-white/20"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <SkipForward className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-white hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <span className="text-white text-sm ml-2">
                  {Math.floor(progress * 0.9)}:00 / {replay.duracao}
                </span>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Maximize className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Video Info */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-12 w-12 border-2 border-primary/50">
              <AvatarImage src={replay.instrutorAvatar} />
              <AvatarFallback>{replay.instrutor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">{replay.titulo}</h2>
              <p className="text-muted-foreground">{replay.instrutor}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {replay.visualizacoes.toLocaleString()} visualizações
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {replay.duracao}
                </span>
                <span>{replay.data}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 gap-2" onClick={() => setIsPlaying(true)}>
              <Play className="h-4 w-4" />
              {replay.progresso > 0 ? 'Continuar Assistindo' : 'Assistir Agora'}
            </Button>
            <Button variant="outline">
              Baixar Material
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
