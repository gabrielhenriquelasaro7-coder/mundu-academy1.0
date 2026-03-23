import { Radio, Calendar, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

interface EmptyLiveStateProps {
  onViewAgenda?: () => void;
}

export const EmptyLiveState = ({ onViewAgenda }: EmptyLiveStateProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-card/50 border-border/50 overflow-hidden">
        <CardContent className="p-0">
          {/* Gradient background */}
          <div className="aspect-video bg-gradient-to-br from-muted/50 via-muted/30 to-background relative flex items-center justify-center">
            {/* Animated waves/pulse effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-32 h-32 rounded-full border-2 border-primary/20"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute w-24 h-24 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
            </div>

            {/* Center icon */}
            <div className="relative z-10 text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mx-auto border border-border/50">
                <Radio className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">
                  Nenhuma live acontecendo agora
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto">
                  Fique tranquilo! Confira a agenda para ver as próximas transmissões 
                  e ative as notificações para não perder nada.
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="p-6 flex flex-col sm:flex-row items-center justify-center gap-3 bg-muted/20">
            <Button onClick={onViewAgenda} className="gap-2">
              <Calendar className="h-4 w-4" />
              Ver Agenda de Lives
            </Button>
            <Button variant="outline" className="gap-2">
              <Bell className="h-4 w-4" />
              Ativar Notificações
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
