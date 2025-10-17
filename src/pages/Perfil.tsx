import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { Calendar, Clock, Trophy, BookOpen, Target, TrendingUp } from "lucide-react"

const stats = [
  { icon: BookOpen, label: "Aulas Assistidas", value: "45 / 120" },
  { icon: Trophy, label: "Conquistas", value: "12 / 30" },
  { icon: Target, label: "Módulos Completos", value: "3 / 8" },
  { icon: TrendingUp, label: "Sequência Atual", value: "7 dias" },
]

const recentActivity = [
  { date: "2024-10-13", action: "Completou Dropshipping - Aula 9", xp: 100 },
  { date: "2024-10-13", action: "Ganhou conquista: Sequência de 7 Dias", xp: 200 },
  { date: "2024-10-12", action: "Completou Tráfego Pago - Aula 7", xp: 100 },
  { date: "2024-10-12", action: "Comentou na Comunidade", xp: 10 },
  { date: "2024-10-11", action: "Completou Criativos que Vendem - Aula 5", xp: 100 },
]

export function Perfil() {
  const { user } = useAuth()

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold">Meu Perfil</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Acompanhe sua evolução na plataforma
        </p>
      </motion.div>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-32 w-32 border-4 border-primary">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-4xl">
                  {user?.name?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
                <div className="mt-4 flex items-center gap-3 justify-center md:justify-start">
                  <Badge variant="default" className="text-sm">
                    Nível {user?.level}
                  </Badge>
                  <Badge variant="outline">{user?.xp} XP</Badge>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progresso para Nível {(user?.level || 0) + 1}</span>
                    <span className="font-medium">
                      {user?.xp} / 3000 XP
                    </span>
                  </div>
                  <Progress value={(user?.xp || 0) / 30} />
                </div>
              </div>
              <Button size="lg">Editar Perfil</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.2 }}
            >
              <Card className="hover:scale-105 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Atividade Recente
              </CardTitle>
              <CardDescription>
                Suas últimas ações na plataforma
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between gap-4 rounded-lg p-3 transition-all hover:bg-accent"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{activity.date}</span>
                    </div>
                  </div>
                  <Badge variant="outline">+{activity.xp} XP</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Learning Stats */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Estatísticas de Aprendizado</CardTitle>
              <CardDescription>
                Seu progresso detalhado
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mentalidade Empreendedora</span>
                  <span className="text-sm text-muted-foreground">100%</span>
                </div>
                <Progress value={100} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Dropshipping</span>
                  <span className="text-sm text-muted-foreground">75%</span>
                </div>
                <Progress value={75} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Tráfego Pago</span>
                  <span className="text-sm text-muted-foreground">60%</span>
                </div>
                <Progress value={60} />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Criativos que Vendem</span>
                  <span className="text-sm text-muted-foreground">40%</span>
                </div>
                <Progress value={40} />
              </div>
              <div className="pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Progresso Geral</span>
                  <span className="font-semibold text-primary">44%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

