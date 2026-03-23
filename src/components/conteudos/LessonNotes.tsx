import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  StickyNote,
  Plus,
  X,
  Check,
  Edit3,
  Trash2,
  Tag,
  ChevronDown,
  ChevronUp,
  Clock,
  Star,
  StarOff
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Note {
  id: string;
  content: string;
  tags: string[];
  createdAt: string;
  isFavorite: boolean;
  timestamp?: string; // Video timestamp
}

interface LessonNotesProps {
  lessonId: string;
  lessonTitle: string;
  moduleTitle: string;
}

const tagOptions = ["importante", "revisar", "dúvida", "insight", "exemplo"];
const tagColors: Record<string, string> = {
  importante: "bg-destructive/20 text-destructive border-destructive/30",
  revisar: "bg-accent/20 text-accent border-accent/30",
  dúvida: "bg-warning/20 text-warning border-warning/30",
  insight: "bg-primary/20 text-primary border-primary/30",
  exemplo: "bg-secondary/20 text-secondary border-secondary/30",
};

// Mock initial notes
const mockNotes: Note[] = [
  {
    id: "1",
    content: "Os 3 pilares do marketing digital: Aquisição, Engajamento e Conversão. Lembrar de aplicar no projeto atual.",
    tags: ["importante", "insight"],
    createdAt: "2026-01-25",
    isFavorite: true,
    timestamp: "05:32"
  },
  {
    id: "2",
    content: "Pesquisar mais sobre métricas de CAC e LTV mencionadas no vídeo.",
    tags: ["revisar", "dúvida"],
    createdAt: "2026-01-25",
    isFavorite: false,
    timestamp: "12:15"
  }
];

export function LessonNotes({ lessonId, lessonTitle, moduleTitle }: LessonNotesProps) {
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNote, setNewNote] = useState({ content: "", tags: [] as string[], timestamp: "" });

  const addNote = () => {
    if (!newNote.content.trim()) return;
    
    const note: Note = {
      id: Date.now().toString(),
      content: newNote.content,
      tags: newNote.tags,
      createdAt: new Date().toISOString().split("T")[0],
      isFavorite: false,
      timestamp: newNote.timestamp || undefined
    };
    
    setNotes([note, ...notes]);
    setNewNote({ content: "", tags: [], timestamp: "" });
    setIsCreating(false);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setNotes(notes.map(n => 
      n.id === id ? { ...n, isFavorite: !n.isFavorite } : n
    ));
  };

  const toggleTag = (tag: string) => {
    setNewNote(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) 
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  return (
    <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <StickyNote className="h-4 w-4 text-primary" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-foreground">Minhas Anotações</h3>
            <p className="text-xs text-foreground-muted">{notes.length} nota{notes.length !== 1 ? "s" : ""}</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-foreground-muted" />
        ) : (
          <ChevronDown className="h-5 w-5 text-foreground-muted" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-border/30"
          >
            <div className="p-4 space-y-4">
              {/* Add Note Button / Form */}
              {!isCreating ? (
                <Button
                  onClick={() => setIsCreating(true)}
                  variant="outline"
                  className="w-full border-dashed border-primary/30 text-primary hover:bg-primary/5"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Anotação
                </Button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 p-4 rounded-lg bg-background/50 border border-border/50"
                >
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-foreground-muted" />
                    <Input
                      placeholder="Timestamp (ex: 05:32)"
                      value={newNote.timestamp}
                      onChange={(e) => setNewNote({ ...newNote, timestamp: e.target.value })}
                      className="w-28 h-8 text-sm"
                    />
                  </div>
                  <Textarea
                    placeholder="Escreva sua anotação..."
                    value={newNote.content}
                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                    rows={3}
                    className="resize-none"
                    autoFocus
                  />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Tag className="h-3 w-3 text-foreground-muted" />
                      <span className="text-xs text-foreground-muted">Tags:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tagOptions.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className={cn(
                            "cursor-pointer text-xs transition-all",
                            newNote.tags.includes(tag)
                              ? tagColors[tag]
                              : "hover:bg-muted"
                          )}
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <Button size="sm" onClick={addNote} className="flex-1">
                      <Check className="h-4 w-4 mr-1" />
                      Salvar
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setIsCreating(false);
                        setNewNote({ content: "", tags: [], timestamp: "" });
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Notes List */}
              <div className="space-y-3 max-h-80 overflow-y-auto">
                <AnimatePresence mode="popLayout">
                  {notes.map((note) => (
                    <motion.div
                      key={note.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group p-3 rounded-lg bg-background/50 border border-border/30 hover:border-primary/30 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        {note.timestamp && (
                          <button className="flex items-center gap-1 text-xs text-primary hover:underline">
                            <Clock className="h-3 w-3" />
                            {note.timestamp}
                          </button>
                        )}
                        <div className="flex items-center gap-1 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => toggleFavorite(note.id)}
                            className="p-1 rounded hover:bg-muted transition-colors"
                          >
                            {note.isFavorite ? (
                              <Star className="h-3.5 w-3.5 text-warning fill-warning" />
                            ) : (
                              <StarOff className="h-3.5 w-3.5 text-foreground-subtle" />
                            )}
                          </button>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="p-1 rounded hover:bg-destructive/10 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-destructive" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-sm text-foreground leading-relaxed mb-2">
                        {note.content}
                      </p>
                      
                      {note.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {note.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className={cn("text-[10px]", tagColors[tag])}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {notes.length === 0 && (
                  <div className="text-center py-6 text-foreground-muted">
                    <StickyNote className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Nenhuma anotação ainda</p>
                    <p className="text-xs mt-1">Clique em "Nova Anotação" para começar</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
