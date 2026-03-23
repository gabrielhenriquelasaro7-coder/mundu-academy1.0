import { motion } from "framer-motion";
import { TrendingUp, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrendingTopic {
  id: string;
  category: string;
  topic: string;
  posts: number;
}

const trendingTopics: TrendingTopic[] = [
  {
    id: "1",
    category: "Liderança",
    topic: "#GestãoÁgil",
    posts: 2340,
  },
  {
    id: "2",
    category: "Tecnologia",
    topic: "Inteligência Artificial",
    posts: 15200,
  },
  {
    id: "3",
    category: "Carreira",
    topic: "#NovosDesafios",
    posts: 892,
  },
  {
    id: "4",
    category: "Mundu Academy",
    topic: "Trilha de Vendas",
    posts: 543,
  },
  {
    id: "5",
    category: "Negócios",
    topic: "#Empreendedorismo",
    posts: 3210,
  },
];

export function TrendingTopics() {
  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Tendências
        </h3>
      </div>

      <div>
        {trendingTopics.map((topic, idx) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="p-4 hover:bg-muted/50 transition-colors cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-muted-foreground">
                  {topic.category} · Em alta
                </span>
                <p className="font-semibold text-foreground mt-0.5">{topic.topic}</p>
                <span className="text-xs text-muted-foreground">
                  {formatNumber(topic.posts)} posts
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-4 border-t border-border">
        <Button variant="link" className="text-primary p-0 h-auto font-normal">
          Mostrar mais
        </Button>
      </div>
    </div>
  );
}
