import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Share2, Users, TrendingUp } from "lucide-react"

const posts = [
  {
    id: 1,
    author: {
      name: "Maria Santos",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
      level: 15,
    },
    content: "Acabei de fechar minha primeira venda de R$ 5.000! As estratégias do módulo de Dropshipping funcionam mesmo. Obrigada Stack Digital!",
    image: null,
    likes: 124,
    comments: 23,
    shares: 8,
    timeAgo: "2h atrás",
  },
  {
    id: 2,
    author: {
      name: "Carlos Oliveira",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos",
      level: 22,
    },
    content: "Dica rápida para quem está começando com tráfego pago: sempre teste pelo menos 3 criativos diferentes antes de escalar o orçamento. Economizei muito dinheiro aprendendo isso!",
    image: null,
    likes: 89,
    comments: 15,
    shares: 12,
    timeAgo: "5h atrás",
  },
  {
    id: 3,
    author: {
      name: "Ana Paula",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
      level: 18,
    },
    content: "Alguém mais tendo dificuldade com a aula 7 do módulo de Criativos? Estou tentando entender melhor sobre hooks de atenção.",
    image: null,
    likes: 45,
    comments: 31,
    shares: 3,
    timeAgo: "8h atrás",
  },
  {
    id: 4,
    author: {
      name: "Pedro Costa",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
      level: 25,
    },
    content: "Automatizei todo meu processo de atendimento usando as técnicas do módulo de IA. Agora consigo atender 10x mais clientes com a mesma qualidade!",
    image: null,
    likes: 156,
    comments: 42,
    shares: 28,
    timeAgo: "1d atrás",
  },
]

const stats = [
  { label: "Membros Online", value: "342", icon: Users },
  { label: "Posts Hoje", value: "89", icon: MessageCircle },
  { label: "Trending", value: "12", icon: TrendingUp },
]

export function Comunidade() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold">Comunidade Stack</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Conecte-se com outros membros e compartilhe sua jornada
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Posts Feed */}
        <div className="space-y-6 lg:col-span-2">
          {/* Create Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" className="flex-1 justify-start">
                    Compartilhe algo com a comunidade...
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Posts */}
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index + 0.3 }}
            >
              <Card className="hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>
                          {post.author.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{post.author.name}</p>
                          <Badge variant="secondary" className="text-xs">
                            Nível {post.author.level}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {post.timeAgo}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-relaxed">{post.content}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-6 border-t pt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-2"
                      onClick={() => toggleLike(post.id)}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          likedPosts.includes(post.id)
                            ? "fill-red-500 text-red-500"
                            : ""
                        }`}
                      />
                      <span>
                        {likedPosts.includes(post.id)
                          ? post.likes + 1
                          : post.likes}
                      </span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Share2 className="h-4 w-4" />
                      <span>{post.shares}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Top Contribuidores</h3>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}`}
                        />
                        <AvatarFallback>U{i}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">Usuário {i}</p>
                        <p className="text-xs text-muted-foreground">
                          {150 - i * 10} posts
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline">#{i}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Regras da Comunidade</h3>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Seja respeitoso com todos os membros</p>
                <p>• Compartilhe conhecimento e experiências</p>
                <p>• Evite spam e conteúdo inadequado</p>
                <p>• Ajude outros membros sempre que possível</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

