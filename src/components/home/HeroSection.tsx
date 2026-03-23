import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Clock, Trophy, Users, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroBanner {
  id: string;
  badge: string;
  badgeType: "collab" | "masterclass" | "curso" | "live" | "workshop";
  title: string;
  highlight: string;
  titleEnd: string;
  description: string;
  duration: string;
  xp: string;
  students: string;
  image: string;
  ctaText: string;
}

const banners: HeroBanner[] = [
  {
    id: "1",
    badge: "COLLAB EXCLUSIVA",
    badgeType: "collab",
    title: "Domine o ",
    highlight: "Growth Marketing",
    titleEnd: " em 30 dias",
    description: "Trilha completa com Thiago Nigro. Do zero ao avançado em estratégias de crescimento que geraram mais de R$ 50M em vendas.",
    duration: "12 horas",
    xp: "+800 XP",
    students: "2.4k alunos",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80",
    ctaText: "Começar Trilha",
  },
  {
    id: "2",
    badge: "MASTERCLASS",
    badgeType: "masterclass",
    title: "Aprenda ",
    highlight: "Vendas B2B",
    titleEnd: " com Aaron Ross",
    description: "O criador do Predictable Revenue ensina como escalar vendas de forma previsível e construir times de alta performance.",
    duration: "4 horas",
    xp: "+500 XP",
    students: "1.8k alunos",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80",
    ctaText: "Assistir Masterclass",
  },
  {
    id: "3",
    badge: "CURSO COMPLETO",
    badgeType: "curso",
    title: "Construa sua ",
    highlight: "Marca Pessoal",
    titleEnd: " de sucesso",
    description: "8 módulos práticos para você se posicionar como autoridade no mercado e atrair oportunidades de forma orgânica.",
    duration: "6 horas",
    xp: "+450 XP",
    students: "3.2k alunos",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=1920&q=80",
    ctaText: "Começar Curso",
  },
  {
    id: "4",
    badge: "AO VIVO HOJE",
    badgeType: "live",
    title: "Workshop: ",
    highlight: "Pitch Perfeito",
    titleEnd: " para Investidores",
    description: "Aprenda a estruturar e apresentar seu pitch de forma convincente. Sessão ao vivo com feedback em tempo real.",
    duration: "2 horas",
    xp: "+200 XP",
    students: "456 inscritos",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1920&q=80",
    ctaText: "Participar Agora",
  },
  {
    id: "5",
    badge: "WORKSHOP",
    badgeType: "workshop",
    title: "Domine as ",
    highlight: "Técnicas de Negociação",
    titleEnd: " avançadas",
    description: "Workshop intensivo com exercícios práticos. Aprenda a negociar como os melhores executivos do mercado.",
    duration: "3 horas",
    xp: "+350 XP",
    students: "890 alunos",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80",
    ctaText: "Entrar no Workshop",
  },
];

const badgeConfig = {
  collab: { border: "border-secondary/50", bg: "bg-background/80", text: "text-secondary", dot: "bg-secondary" },
  masterclass: { border: "border-amber-400/50", bg: "bg-background/80", text: "text-amber-400", dot: "bg-amber-400" },
  curso: { border: "border-blue-400/50", bg: "bg-background/80", text: "text-blue-400", dot: "bg-blue-400" },
  live: { border: "border-red-500/50", bg: "bg-background/80", text: "text-red-400", dot: "bg-red-500" },
  workshop: { border: "border-purple-400/50", bg: "bg-background/80", text: "text-purple-400", dot: "bg-purple-400" },
};

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const current = banners[currentIndex];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-secondary/20">
      {/* Background Image with Overlay */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            alt="Hero Background"
            className="h-full w-full object-cover"
          />
          {/* Overlays - balanced visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative py-8 sm:py-14 md:py-20 px-4 sm:px-10 md:px-16 lg:px-20">
        <div className="max-w-xl sm:ml-4">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Badge */}
              <div
                className={`mb-3 sm:mb-5 inline-flex items-center gap-2 sm:gap-2.5 rounded-full border backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 ${badgeConfig[current.badgeType].border} ${badgeConfig[current.badgeType].bg}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${badgeConfig[current.badgeType].dot}`} />
                  <span className={`relative inline-flex h-2 w-2 rounded-full ${badgeConfig[current.badgeType].dot}`} />
                </span>
                <span className={`text-xs sm:text-sm font-semibold tracking-wide ${badgeConfig[current.badgeType].text}`}>
                  {current.badge}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight">
                <span className="text-foreground">{current.title}</span>
                <span className="text-secondary">{current.highlight}</span>
                <span className="text-foreground">{current.titleEnd}</span>
              </h1>

              {/* Description */}
              <p className="mb-4 sm:mb-8 text-sm sm:text-base text-foreground-muted max-w-lg leading-relaxed line-clamp-3 sm:line-clamp-none">
                {current.description}
              </p>

              {/* Stats */}
              <div className="mb-4 sm:mb-8 flex flex-wrap gap-3 sm:gap-6">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-secondary" />
                  <span className="text-xs sm:text-sm text-foreground-muted">{current.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Trophy className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-secondary" />
                  <span className="text-xs sm:text-sm text-foreground-muted">{current.xp}</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-secondary" />
                  <span className="text-xs sm:text-sm text-foreground-muted">{current.students}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                <Button size="sm" className="gap-1.5 px-3 py-2 sm:px-6 sm:py-2.5 bg-primary hover:bg-primary/90 text-xs sm:text-base h-auto">
                  <Play className="h-3 w-3 sm:h-4 sm:w-4" />
                  {current.ctaText}
                </Button>
                <Button size="sm" variant="outline" className="gap-1.5 px-3 py-2 sm:px-6 sm:py-2.5 border-secondary/50 text-secondary hover:bg-secondary/10 hover:text-secondary text-xs sm:text-base h-auto">
                  Ver Detalhes
                  <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrow Left */}
        <button
          onClick={goPrev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-background/50 backdrop-blur-sm border border-white/10 text-foreground-muted hover:text-foreground hover:bg-background/70 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Navigation Arrow Right */}
        <button
          onClick={goNext}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-background/50 backdrop-blur-sm border border-white/10 text-foreground-muted hover:text-foreground hover:bg-background/70 transition-colors"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-6 bg-secondary"
                  : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}