import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Clock, 
  BookOpen, 
  Target, 
  Flame, 
  Trophy, 
  Calendar,
  Award,
  Zap,
  ChevronRight,
  PlayCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Mock data
const weeklyStudyData = [
  { day: "Seg", hours: 2.5, xp: 150 },
  { day: "Ter", hours: 1.8, xp: 120 },
  { day: "Qua", hours: 3.2, xp: 200 },
  { day: "Qui", hours: 2.0, xp: 140 },
  { day: "Sex", hours: 2.8, xp: 180 },
  { day: "Sáb", hours: 4.0, xp: 280 },
  { day: "Dom", hours: 1.5, xp: 100 },
];

const monthlyProgressData = [
  { week: "Sem 1", completed: 4, started: 2 },
  { week: "Sem 2", completed: 6, started: 3 },
  { week: "Sem 3", completed: 5, started: 4 },
  { week: "Sem 4", completed: 8, started: 2 },
];

const categoryData = [
  { name: "Marketing", value: 35, color: "hsl(145, 73%, 30%)" },
  { name: "Vendas", value: 25, color: "hsl(268, 40%, 58%)" },
  { name: "Gestão", value: 20, color: "hsl(145, 38%, 60%)" },
  { name: "Finanças", value: 12, color: "hsl(38, 92%, 50%)" },
  { name: "Outros", value: 8, color: "hsl(0, 0%, 45%)" },
];

const recentActivities = [
  { type: "lesson", title: "Fundamentos de Copy", xp: 75, time: "2h atrás" },
  { type: "challenge", title: "Desafio Diário", xp: 50, time: "4h atrás" },
  { type: "module", title: "Módulo Marketing Digital", xp: 200, time: "1 dia atrás" },
  { type: "lesson", title: "Técnicas de Negociação", xp: 75, time: "1 dia atrás" },
];

const upcomingGoals = [
  { title: "Completar Trilha de Vendas", progress: 72, deadline: "3 dias" },
  { title: "Assistir 10 aulas esta semana", progress: 60, deadline: "4 dias" },
  { title: "Conquistar Badge Networking Pro", progress: 45, deadline: "7 dias" },
];

export function ProgressSection() {
  const stats = [
    { 
      icon: Flame, 
      label: "Ofensiva", 
      value: "12 dias", 
      subtext: "Recorde: 28 dias",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    { 
      icon: Clock, 
      label: "Tempo Total", 
      value: "48h 32min", 
      subtext: "Este mês",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    { 
      icon: BookOpen, 
      label: "Aulas Completas", 
      value: "67", 
      subtext: "+8 esta semana",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    { 
      icon: Trophy, 
      label: "XP Total", 
      value: "4.850", 
      subtext: "Nível 12",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={index} className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <TrendingUp className="h-3 w-3 text-primary" />
              </div>
              <div className="mt-3">
                <p className="text-xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-foreground-muted mt-0.5">{stat.label}</p>
                <p className="text-[10px] text-foreground-subtle">{stat.subtext}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Study Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Horas de Estudo - Esta Semana
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyStudyData}>
                    <defs>
                      <linearGradient id="colorHoursProfile" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(145, 73%, 30%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(145, 73%, 30%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 15%)" />
                    <XAxis 
                      dataKey="day" 
                      stroke="hsl(0, 0%, 45%)"
                      fontSize={10}
                    />
                    <YAxis 
                      stroke="hsl(0, 0%, 45%)"
                      fontSize={10}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 8%)",
                        border: "1px solid hsl(0, 0%, 15%)",
                        borderRadius: "8px",
                        color: "hsl(0, 0%, 88%)"
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="hours" 
                      stroke="hsl(145, 73%, 30%)" 
                      fill="url(#colorHoursProfile)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Progress */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Target className="h-4 w-4 text-accent" />
                Módulos Concluídos - Este Mês
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyProgressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 15%)" />
                    <XAxis 
                      dataKey="week" 
                      stroke="hsl(0, 0%, 45%)"
                      fontSize={10}
                    />
                    <YAxis 
                      stroke="hsl(0, 0%, 45%)"
                      fontSize={10}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 8%)",
                        border: "1px solid hsl(0, 0%, 15%)",
                        borderRadius: "8px",
                        color: "hsl(0, 0%, 88%)"
                      }}
                    />
                    <Bar 
                      dataKey="completed" 
                      fill="hsl(145, 73%, 30%)" 
                      radius={[4, 4, 0, 0]}
                      name="Concluídos"
                    />
                    <Bar 
                      dataKey="started" 
                      fill="hsl(268, 40%, 58%)" 
                      radius={[4, 4, 0, 0]}
                      name="Em andamento"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Award className="h-4 w-4 text-secondary" />
                Áreas de Estudo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-36 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={35}
                      outerRadius={55}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: "hsl(0, 0%, 8%)",
                        border: "1px solid hsl(0, 0%, 15%)",
                        borderRadius: "8px",
                        color: "hsl(0, 0%, 88%)"
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 space-y-1.5">
                {categoryData.slice(0, 4).map((category, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-2 h-2 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-foreground-muted">{category.name}</span>
                    </div>
                    <span className="text-foreground font-medium">{category.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Zap className="h-4 w-4 text-warning" />
                Atividades Recentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-center gap-2 p-2 rounded-lg bg-background/50 hover:bg-background transition-colors cursor-pointer group"
                >
                  <div className="p-1.5 rounded-lg bg-primary/10">
                    <PlayCircle className="h-3 w-3 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">
                      {activity.title}
                    </p>
                    <p className="text-[10px] text-foreground-subtle">{activity.time}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold">
                    <span>+{activity.xp}</span>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                Metas em Andamento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingGoals.map((goal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="space-y-1.5 p-2 rounded-lg bg-background/50 hover:bg-background transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-foreground truncate">
                      {goal.title}
                    </p>
                    <ChevronRight className="h-3 w-3 text-foreground-subtle group-hover:text-primary transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-foreground-muted">{goal.progress}%</span>
                      <span className="text-foreground-subtle">{goal.deadline}</span>
                    </div>
                    <Progress value={goal.progress} className="h-1.5" />
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
