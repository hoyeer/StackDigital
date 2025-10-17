import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Trophy, Target, TrendingUp } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

const stats = [
  {
    icon: BookOpen,
    title: "Aulas Concluídas",
    value: "45",
    total: "120",
    color: "text-blue-500",
  },
  {
    icon: Trophy,
    title: "Conquistas",
    value: "12",
    total: "30",
    color: "text-yellow-500",
  },
  {
    icon: Target,
    title: "Módulos Completos",
    value: "3",
    total: "8",
    color: "text-green-500",
  },
  {
    icon: TrendingUp,
    title: "Sequência Diária",
    value: "7",
    total: "dias",
    color: "text-primary",
  },
]

const modules = [
  { name: "Mentalidade Empreendedora", progress: 100, lessons: "12/12" },
  { name: "Dropshipping", progress: 75, lessons: "9/12" },
  { name: "Tráfego Pago", progress: 60, lessons: "7/12" },
  { name: "Criativos que Vendem", progress: 40, lessons: "5/12" },
  { name: "Clonagem Estratégica", progress: 0, lessons: "0/10" },
]

export function Dashboard() {
  const { user } = useAuth()

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold">Olá, {user?.name}!</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Continue sua jornada de aprendizado
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={index} variants={item}>
              <Card className="hover:scale-105 transition-all cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stat.value}
                    <span className="text-sm text-muted-foreground ml-1">
                      / {stat.total}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Progress Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Seu Progresso de XP</CardTitle>
              <CardDescription>
                Faltam 550 XP para o próximo nível
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge>Nível {user?.level}</Badge>
                <span className="text-sm font-medium">
                  {user?.xp} / 3000 XP
                </span>
              </div>
              <Progress value={(user?.xp || 0) / 30} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
              <CardDescription>
                Suas últimas conquistas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Trophy className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Completou Dropshipping - Aula 9</p>
                  <p className="text-xs text-muted-foreground">Há 2 horas</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Ganhou 100 XP</p>
                  <p className="text-xs text-muted-foreground">Há 3 horas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Modules Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Progresso dos Módulos</CardTitle>
            <CardDescription>
              Continue de onde parou
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {modules.map((module, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{module.name}</span>
                  <Badge variant="outline">{module.lessons}</Badge>
                </div>
                <Progress value={module.progress} />
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

