import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Crown, Star, Target } from "lucide-react"

const topUsers = [
  {
    rank: 1,
    name: "Rafael Costa",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rafael",
    xp: 8540,
    level: 28,
    achievements: 25,
  },
  {
    rank: 2,
    name: "Julia Mendes",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Julia",
    xp: 7320,
    level: 25,
    achievements: 22,
  },
  {
    rank: 3,
    name: "Lucas Ferreira",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas",
    xp: 6890,
    level: 24,
    achievements: 20,
  },
  {
    rank: 4,
    name: "Beatriz Silva",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Beatriz",
    xp: 5670,
    level: 21,
    achievements: 18,
  },
  {
    rank: 5,
    name: "Fernando Souza",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fernando",
    xp: 4950,
    level: 19,
    achievements: 16,
  },
]

const achievements = [
  {
    icon: Trophy,
    title: "Primeiro Módulo",
    description: "Complete seu primeiro módulo",
    unlocked: true,
    rarity: "comum",
  },
  {
    icon: Target,
    title: "Sequência de 7 Dias",
    description: "Acesse a plataforma por 7 dias consecutivos",
    unlocked: true,
    rarity: "comum",
  },
  {
    icon: Star,
    title: "100 Aulas Assistidas",
    description: "Complete 100 aulas na plataforma",
    unlocked: true,
    rarity: "raro",
  },
  {
    icon: Medal,
    title: "Top 10 Semanal",
    description: "Entre no top 10 do ranking semanal",
    unlocked: false,
    rarity: "épico",
  },
  {
    icon: Crown,
    title: "Mestre Stack",
    description: "Complete todos os módulos com 100%",
    unlocked: false,
    rarity: "lendário",
  },
  {
    icon: Award,
    title: "Mentor da Comunidade",
    description: "Ajude 50 membros na comunidade",
    unlocked: false,
    rarity: "épico",
  },
]

const rarityColors: Record<string, string> = {
  comum: "bg-gray-500",
  raro: "bg-blue-500",
  épico: "bg-purple-500",
  lendário: "bg-yellow-500",
}

export function Premiacoes() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold">Premiações e Rankings</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Acompanhe os melhores da Stack Digital
        </p>
      </motion.div>

      {/* Current User Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
          <CardHeader>
            <CardTitle>Seu Desempenho</CardTitle>
            <CardDescription>Estatísticas da semana atual</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">#23</p>
                <p className="text-sm text-muted-foreground">Posição</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">2,450</p>
                <p className="text-sm text-muted-foreground">XP Total</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Conquistas</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">45</p>
                <p className="text-sm text-muted-foreground">Aulas Completas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ranking */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                Ranking Semanal
              </CardTitle>
              <CardDescription>
                Os 5 membros com mais XP esta semana
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {topUsers.map((user, index) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index + 0.3 }}
                  className={`flex items-center justify-between rounded-lg p-3 transition-all hover:bg-accent ${
                    user.rank <= 3 ? "bg-primary/5 border border-primary/20" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {user.rank === 1 && (
                        <Crown className="absolute -top-3 -right-2 h-5 w-5 text-yellow-500" />
                      )}
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${
                          user.rank === 1
                            ? "bg-yellow-500 text-white"
                            : user.rank === 2
                            ? "bg-gray-400 text-white"
                            : user.rank === 3
                            ? "bg-amber-600 text-white"
                            : "bg-muted"
                        }`}
                      >
                        {user.rank}
                      </span>
                    </div>
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>Nível {user.level}</span>
                        <span>•</span>
                        <span>{user.achievements} conquistas</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="default">{user.xp} XP</Badge>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Conquistas
              </CardTitle>
              <CardDescription>
                Suas medalhas e realizações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index + 0.3 }}
                    className={`flex items-center gap-4 rounded-lg p-3 transition-all ${
                      achievement.unlocked
                        ? "bg-accent hover:scale-105 cursor-pointer"
                        : "opacity-50 grayscale"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${
                        achievement.unlocked
                          ? rarityColors[achievement.rarity]
                          : "bg-muted"
                      }`}
                    >
                      <Icon
                        className={`h-6 w-6 ${
                          achievement.unlocked ? "text-white" : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm">{achievement.title}</p>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            achievement.unlocked ? rarityColors[achievement.rarity] : ""
                          }`}
                        >
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {achievement.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

