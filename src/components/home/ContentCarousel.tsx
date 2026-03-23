import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Clock, TrendingUp, Users, Trophy } from "lucide-react";
import { useState, useRef } from "react";

interface ContentItem {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  duration?: string;
  xp: number;
  progress?: number;
  type: "course" | "masterclass" | "challenge" | "case" | "collab";
  participants?: number;
  badge?: string;
}

interface ContentCarouselProps {
  title: string;
  subtitle?: string;
  items: ContentItem[];
  showXP?: boolean;
}

const typeColors = {
  course: "bg-primary",
  masterclass: "bg-accent",
  challenge: "bg-secondary",
  case: "bg-primary",
  collab: "bg-secondary",
};

export function ContentCarousel({ title, subtitle, items, showXP = true }: ContentCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  return (
    <section className="py-3 sm:py-4">
      {/* Header */}
      <div className="mb-3 sm:mb-5 flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm sm:text-lg font-semibold text-foreground truncate">{title}</h2>
          {subtitle && <p className="text-[10px] sm:text-sm text-foreground-muted mt-0.5 truncate hidden sm:block">{subtitle}</p>}
        </div>

        {/* Navigation buttons - hidden on mobile for cleaner UI */}
        <div className="hidden sm:flex gap-2 flex-shrink-0 ml-3">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/50 transition-all hover:border-secondary/50 hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4 text-foreground-muted" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/50 transition-all hover:border-secondary/50 hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4 text-foreground-muted" />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-3 sm:gap-5 overflow-x-auto pb-2 sm:pb-4 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group w-[160px] sm:w-[280px] flex-shrink-0"
            >
              <div className="overflow-hidden rounded-lg sm:rounded-xl border border-border/50 bg-background transition-all hover:border-secondary/30">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Play button overlay - hidden on mobile */}
                  <div className="absolute inset-0 hidden sm:flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 backdrop-blur transition-transform group-hover:scale-110">
                      <Play className="h-5 w-5 text-primary-foreground ml-0.5" />
                    </div>
                  </div>

                  {/* Type badge */}
                  <div className="absolute left-2 sm:left-3 top-2 sm:top-3">
                    <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-white ${typeColors[item.type]}`}>
                      {item.type}
                    </span>
                  </div>

                  {/* Duration - hidden on mobile */}
                  {item.duration && (
                    <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 hidden sm:flex items-center gap-1 rounded bg-black/60 px-2 py-1 backdrop-blur">
                      <Clock className="h-3 w-3 text-foreground-muted" />
                      <span className="text-xs text-foreground">{item.duration}</span>
                    </div>
                  )}

                  {/* Progress bar */}
                  {item.progress !== undefined && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-muted">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  )}
                </div>

                {/* Content - Compact on mobile */}
                <div className="p-2 sm:p-4">
                  <h3 className="text-xs sm:text-base font-medium text-foreground line-clamp-2 mb-0.5 sm:mb-1 group-hover:text-secondary transition-colors leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] sm:text-sm text-foreground-muted line-clamp-1">{item.subtitle}</p>

                  {/* Footer - Simplified on mobile */}
                  <div className="mt-1.5 sm:mt-3 flex items-center justify-between">
                    {showXP && (
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                        <span className="text-[10px] sm:text-sm font-semibold text-primary">+{item.xp}</span>
                      </div>
                    )}
                    {item.participants && (
                      <div className="hidden sm:flex items-center gap-1.5 text-foreground-subtle">
                        <Users className="h-3.5 w-3.5" />
                        <span className="text-xs">{item.participants.toLocaleString()}</span>
                      </div>
                    )}
                    {item.badge && (
                      <div className="flex items-center gap-1 text-secondary">
                        <Trophy className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        <span className="text-[9px] sm:text-xs font-medium truncate max-w-[60px] sm:max-w-none">{item.badge}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
