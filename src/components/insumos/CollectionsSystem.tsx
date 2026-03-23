import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, X, Bookmark, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export interface Collection {
  id: string;
  name: string;
  color: string;
  itemIds: string[];
  createdAt: string;
}

interface CollectionsSystemProps {
  collections: Collection[];
  onCreateCollection: (name: string, color: string) => void;
  onDeleteCollection: (id: string) => void;
  onRenameCollection: (id: string, name: string) => void;
  selectedCollection: string | null;
  onSelectCollection: (id: string | null) => void;
}

const collectionColors = [
  { id: "green", dot: "bg-emerald-400" },
  { id: "blue", dot: "bg-blue-400" },
  { id: "amber", dot: "bg-amber-400" },
  { id: "violet", dot: "bg-violet-400" },
  { id: "rose", dot: "bg-rose-400" },
  { id: "cyan", dot: "bg-cyan-400" },
];

const getColorStyles = (colorId: string) => {
  return collectionColors.find(c => c.id === colorId) || collectionColors[0];
};

export function CollectionsBar({
  collections,
  onCreateCollection,
  onDeleteCollection,
  selectedCollection,
  onSelectCollection,
}: CollectionsSystemProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [selectedColor, setSelectedColor] = useState("green");
  const { toast } = useToast();

  const handleCreate = () => {
    if (!newName.trim()) return;
    onCreateCollection(newName.trim(), selectedColor);
    setNewName("");
    setIsCreating(false);
    toast({ title: "Coleção criada!", description: `"${newName}" foi adicionada.` });
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* All Items Button */}
      <button
        onClick={() => onSelectCollection(null)}
        className={cn(
          "h-9 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
          selectedCollection === null
            ? "bg-primary text-primary-foreground"
            : "bg-card border border-border text-foreground hover:border-primary/50"
        )}
      >
        Todos
      </button>

      {/* Collection Pills */}
      <AnimatePresence mode="popLayout">
        {collections.map((collection) => {
          const colors = getColorStyles(collection.color);
          const isSelected = selectedCollection === collection.id;
          
          return (
            <motion.button
              key={collection.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={() => onSelectCollection(isSelected ? null : collection.id)}
              className={cn(
                "h-9 px-4 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground hover:border-primary/50"
              )}
            >
              {/* Color Dot */}
              <span className={cn(
                "w-2 h-2 rounded-full flex-shrink-0",
                isSelected ? "bg-primary-foreground" : colors.dot
              )} />
              
              {/* Name */}
              <span>{collection.name}</span>
              
              {/* Count */}
              <span className={cn(
                "text-xs px-1.5 py-0.5 rounded-md font-semibold",
                isSelected
                  ? "bg-primary-foreground/20"
                  : "bg-secondary text-muted-foreground"
              )}>
                {collection.itemIds.length}
              </span>

              {/* Delete X */}
              {isSelected && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCollection(collection.id);
                    onSelectCollection(null);
                    toast({ title: "Coleção excluída" });
                  }}
                  className="p-0.5 -mr-1 rounded hover:bg-primary-foreground/20 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>

      {/* Create New Collection */}
      <AnimatePresence mode="wait">
        {isCreating ? (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            className="h-9 flex items-center gap-2 bg-card border border-primary rounded-lg px-3"
          >
            {/* Color Picker */}
            <div className="flex gap-1">
              {collectionColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={cn(
                    "w-4 h-4 rounded-full transition-all",
                    color.dot,
                    selectedColor === color.id 
                      ? "ring-2 ring-white ring-offset-1 ring-offset-card scale-110" 
                      : "opacity-50 hover:opacity-100"
                  )}
                />
              ))}
            </div>

            {/* Separator */}
            <div className="w-px h-4 bg-border" />

            {/* Name Input */}
            <Input
              autoFocus
              placeholder="Nome..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate();
                if (e.key === "Escape") setIsCreating(false);
              }}
              className="h-6 w-28 text-sm bg-transparent border-none focus-visible:ring-0 px-0"
            />

            {/* Actions */}
            <button
              onClick={handleCreate}
              disabled={!newName.trim()}
              className="p-1 rounded hover:bg-secondary transition-colors disabled:opacity-40"
            >
              <Check className="w-4 h-4 text-primary" />
            </button>
            <button
              onClick={() => {
                setIsCreating(false);
                setNewName("");
              }}
              className="p-1 rounded hover:bg-secondary transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </motion.div>
        ) : (
          <button
            onClick={() => setIsCreating(true)}
            className="h-9 px-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground border border-dashed border-border hover:border-primary/50 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Nova
          </button>
        )}
      </AnimatePresence>
    </div>
  );
}

// Add to Collection Button
interface AddToCollectionProps {
  itemId: string;
  collections: Collection[];
  onAddToCollection: (collectionId: string, itemId: string) => void;
  onRemoveFromCollection: (collectionId: string, itemId: string) => void;
}

export function AddToCollectionButton({
  itemId,
  collections,
  onAddToCollection,
  onRemoveFromCollection,
}: AddToCollectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const collectionsWithItem = collections.filter(c => c.itemIds.includes(itemId));
  const hasCollections = collectionsWithItem.length > 0;

  if (collections.length === 0) return null;

  const toggleCollection = (collection: Collection) => {
    const isIn = collection.itemIds.includes(itemId);
    if (isIn) {
      onRemoveFromCollection(collection.id, itemId);
      toast({ title: "Removido", description: `Removido de "${collection.name}"` });
    } else {
      onAddToCollection(collection.id, itemId);
      toast({ title: "Salvo!", description: `Adicionado em "${collection.name}"` });
    }
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-9 w-9 transition-all",
          hasCollections 
            ? "text-primary hover:text-primary/80" 
            : "text-muted-foreground hover:text-foreground"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Bookmark className={cn("w-5 h-5", hasCollections && "fill-current")} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              className="absolute right-0 top-full mt-2 z-50 bg-card border border-border rounded-xl shadow-xl p-2 min-w-[180px]"
            >
              <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-muted-foreground mb-1">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Salvar em coleção
              </div>

              <div className="space-y-0.5">
                {collections.map((collection) => {
                  const colors = getColorStyles(collection.color);
                  const isIn = collection.itemIds.includes(itemId);
                  
                  return (
                    <button
                      key={collection.id}
                      onClick={() => toggleCollection(collection)}
                      className={cn(
                        "w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors",
                        isIn 
                          ? "bg-primary/10 text-primary" 
                          : "hover:bg-secondary text-foreground"
                      )}
                    >
                      <span className={cn("w-2.5 h-2.5 rounded-full", colors.dot)} />
                      <span className="flex-1 text-left">{collection.name}</span>
                      {isIn && <Check className="w-4 h-4" />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
