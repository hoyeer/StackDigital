import { useRoute } from "wouter"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, PlayCircle, CheckCircle2, Lock, Clock } from "lucide-react"
import { Link } from "wouter"

const modulesData: Record<string, any> = {
  "1": {
    title: "Mentalidade Empreendedora",
    description: "Desenvolva a mentalidade necessária para construir seu império digital",
    progress: 100,
    lessons: [
      { id: 1, title: "Introdução à Mentalidade Empreendedora", duration: "15 min", completed: true },
      { id: 2, title: "Superando o Medo do Fracasso", duration: "20 min", completed: true },
      { id: 3, title: "Definindo Metas Claras", duration: "18 min", completed: true },
      { id: 4, title: "Consistência é a Chave", duration: "22 min", completed: true },
      { id: 5, title: "Construindo Hábitos Vencedores", duration: "25 min", completed: true },
    ],
  },
  "2": {
    title: "Dropshipping",
    description: "Domine a arte de vender online sem estoque",
    progress: 75,
    lessons: [
      { id: 1, title: "O que é Dropshipping", duration: "20 min", completed: true },
      { id: 2, title: "Escolhendo seu Nicho", duration: "25 min", completed: true },
      { id: 3, title: "Fornecedores Confiáveis", duration: "30 min", completed: true },
      { id: 4, title: "Criando sua Loja", duration: "35 min", completed: true },
      { id: 5, title: "Precificação Estratégica", duration: "28 min", completed: false },
      { id: 6, title: "Processamento de Pedidos", duration: "22 min", completed: false },
    ],
  },
}

export function ModuloDetalhes() {
  const [, params] = useRoute("/modulos/:id")
  const moduleId = params?.id || "1"
  const module = modulesData[moduleId] || modulesData["1"]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/modulos">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Módulos
          </Button>
        </Link>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold">{module.title}</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {module.description}
            </p>
          </div>
          <Badge variant="default" className="text-sm">
            {module.progress}% Completo
          </Badge>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Progresso do Módulo</CardTitle>
            <CardDescription>
              {module.lessons.filter((l: any) => l.completed).length} de{" "}
              {module.lessons.length} aulas concluídas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={module.progress} />
          </CardContent>
        </Card>
      </motion.div>

      <div className="space-y-4">
        {module.lessons.map((lesson: any, index: number) => (
          <motion.div
            key={lesson.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <Card className="hover:scale-105 transition-all cursor-pointer">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    {lesson.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : lesson.id === 1 || module.lessons[index - 1]?.completed ? (
                      <PlayCircle className="h-5 w-5 text-primary" />
                    ) : (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      Aula {lesson.id}: {lesson.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant={lesson.completed ? "outline" : "default"}
                  disabled={!lesson.completed && lesson.id !== 1 && !module.lessons[index - 1]?.completed}
                >
                  {lesson.completed ? "Revisar" : "Assistir"}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

