import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Lock, CheckCircle2, PlayCircle, ChevronLeft, ChevronRight, Star, Clock } from "lucide-react"
import { Link } from "wouter"
import { useTheme } from "@/hooks/useTheme"
import { cn } from "@/lib/utils"
import { useRef, useState } from "react"

interface Module {
  id: number
  title: string
  description: string
  progress: number
  lessons: number
  completedLessons: number
  locked: boolean
  duration: string
  category: string
  featured?: boolean
  difficulty: "Iniciante" | "Intermediário" | "Avançado"
  rating: number
}

const modules: Module[] = [
  {
    id: 1,
    title: "Mentalidade Empreendedora",
    description: "Desenvolva a mentalidade necessária para construir seu império digital",
    progress: 100,
    lessons: 12,
    completedLessons: 12,
    locked: false,
    duration: "3h 20min",
    category: "Fundamentos",
    featured: true,
    difficulty: "Iniciante",
    rating: 4.9
  },
  {
    id: 2,
    title: "Dropshipping",
    description: "Domine a arte de vender online sem estoque",
    progress: 75,
    lessons: 12,
    completedLessons: 9,
    locked: false,
    duration: "5h 40min",
    category: "E-commerce",
    featured: true,
    difficulty: "Intermediário",
    rating: 4.8
  },
  {
    id: 3,
    title: "Tráfego Pago",
    description: "Aprenda a escalar seus resultados com anúncios eficientes",
    progress: 60,
    lessons: 12,
    completedLessons: 7,
    locked: false,
    duration: "4h 50min",
    category: "Marketing",
    difficulty: "Avançado",
    rating: 4.7
  },
  {
    id: 4,
    title: "Criativos que Vendem",
    description: "Crie conteúdos que convertem e geram resultados",
    progress: 40,
    lessons: 12,
    completedLessons: 5,
    locked: false,
    duration: "3h 30min",
    category: "Criação",
    difficulty: "Intermediário",
    rating: 4.6
  },
  {
    id: 5,
    title: "Clonagem Estratégica",
    description: "Replique estratégias vencedoras com inteligência",
    progress: 0,
    lessons: 10,
    completedLessons: 0,
    locked: false,
    duration: "4h 15min",
    category: "Estratégia",
    difficulty: "Avançado",
    rating: 4.9
  },
  {
    id: 6,
    title: "VibeCoding",
    description: "Desenvolva suas próprias ferramentas e automações",
    progress: 0,
    lessons: 15,
    completedLessons: 0,
    locked: false,
    duration: "6h 30min",
    category: "Tecnologia",
    featured: true,
    difficulty: "Avançado",
    rating: 4.8
  },
  {
    id: 7,
    title: "Automação e IA",
    description: "Use IA e automação para potencializar seus resultados",
    progress: 0,
    lessons: 14,
    completedLessons: 0,
    locked: false,
    duration: "5h 20min",
    category: "Tecnologia",
    difficulty: "Avançado",
    rating: 4.9
  },
  {
    id: 8,
    title: "Bônus Exclusivos",
    description: "Conteúdos extras e materiais complementares",
    progress: 0,
    lessons: 8,
    completedLessons: 0,
    locked: false,
    duration: "2h 45min",
    category: "Extras",
    difficulty: "Iniciante",
    rating: 4.5
  }
]

const categories = [
  { name: "Em Andamento", modules: modules.filter(m => m.progress > 0 && m.progress < 100) },
  { name: "Recomendados", modules: modules.filter(m => m.featured) },
  { name: "Fundamentos", modules: modules.filter(m => m.category === "Fundamentos") },
  { name: "E-commerce", modules: modules.filter(m => m.category === "E-commerce") },
  { name: "Marketing", modules: modules.filter(m => m.category === "Marketing") },
  { name: "Tecnologia", modules: modules.filter(m => m.category === "Tecnologia") }
]

function ModuleCard({ module }: { module: Module }) {
  const { theme } = useTheme()

  return (
    <motion.div
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileTap={{ scale: 0.98 }}
      className="flex-shrink-0 w-80 cursor-pointer"
    >
      <Link href={`/modulos/${module.id}`}>
        <Card className={cn(
          "overflow-hidden transition-all duration-300 group",
          theme === "dark" 
            ? "bg-gradient-to-br from-gray-900 to-black border-gray-800" 
            : "bg-gradient-to-br from-white to-gray-50 border-gray-200",
          "hover:shadow-2xl hover:shadow-orange-500/20"
        )}>
          {/* Imagem do módulo */}
          <div className="relative h-48 overflow-hidden">
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br",
              module.category === "Fundamentos" && "from-blue-500 to-purple-600",
              module.category === "E-commerce" && "from-green-500 to-teal-600",
              module.category === "Marketing" && "from-orange-500 to-red-600",
              module.category === "Tecnologia" && "from-purple-500 to-pink-600",
              module.category === "Criação" && "from-yellow-500 to-orange-600",
              module.category === "Estratégia" && "from-indigo-500 to-blue-600",
              module.category === "Extras" && "from-gray-500 to-gray-600"
            )}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-white/80" />
              </div>
            </div>
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge 
                className={cn(
                  "text-xs",
                  module.featured 
                    ? "bg-orange-500 text-white" 
                    : theme === "dark" 
                    ? "bg-gray-800 text-gray-300" 
                    : "bg-gray-100 text-gray-700"
                )}
              >
                {module.featured ? "Destaque" : module.category}
              </Badge>
              {module.progress === 100 && (
                <Badge className="bg-green-500 text-white text-xs">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Concluído
                </Badge>
              )}
            </div>

            {/* Status do progresso */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              {module.progress > 0 && (
                <Progress 
                  value={module.progress} 
                  className="h-1 bg-white/20"
                />
              )}
            </div>
          </div>

          <CardContent className="p-4 space-y-3">
            {/* Título e avaliação */}
            <div className="space-y-1">
              <h3 className={cn(
                "font-bold text-lg line-clamp-1 group-hover:text-orange-500 transition-colors",
                theme === "dark" ? "text-white" : "text-gray-900"
              )}>
                {module.title}
              </h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className={cn(
                    "text-sm font-medium",
                    theme === "dark" ? "text-gray-300" : "text-gray-600"
                  )}>
                    {module.rating}
                  </span>
                </div>
                <Badge 
                  variant="outline" 
                  className={cn(
                    "text-xs",
                    module.difficulty === "Iniciante" && "border-green-500 text-green-600",
                    module.difficulty === "Intermediário" && "border-yellow-500 text-yellow-600",
                    module.difficulty === "Avançado" && "border-red-500 text-red-600"
                  )}
                >
                  {module.difficulty}
                </Badge>
              </div>
            </div>

            {/* Descrição */}
            <p className={cn(
              "text-sm line-clamp-2",
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            )}>
              {module.description}
            </p>

            {/* Informações adicionais */}
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  <span className={theme === "dark" ? "text-gray-400" : "text-gray-500"}>
                    {module.lessons} aulas
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span className={theme === "dark" ? "text-gray-400" : "text-gray-500"}>
                    {module.duration}
                  </span>
                </div>
              </div>
              {module.locked ? (
                <Lock className="h-4 w-4 text-gray-500" />
              ) : module.progress === 100 ? (
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              ) : (
                <PlayCircle className="h-4 w-4 text-orange-500" />
              )}
            </div>

            {/* Botão de ação */}
            <Button
              className={cn(
                "w-full transition-all duration-200",
                module.progress > 0 && module.progress < 100 
                  ? "bg-orange-500 hover:bg-orange-600" 
                  : module.progress === 100
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-gray-800 hover:bg-gray-700"
              )}
              disabled={module.locked}
            >
              {module.locked
                ? "Bloqueado"
                : module.progress === 0
                ? "Começar Agora"
                : module.progress === 100
                ? "Revisar Conteúdo"
                : "Continuar"}
            </Button>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}

function CategoryRow({ category }: { category: typeof categories[0] }) {
  const { theme } = useTheme()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320 // width of card + gap
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  if (category.modules.length === 0) return null

  return (
    <div className="space-y-4">
      <h2 className={cn(
        "text-2xl font-bold",
        theme === "dark" ? "text-white" : "text-gray-900"
      )}>
        {category.name}
      </h2>
      
      <div className="relative">
        {/* Botão esquerdo */}
        {canScrollLeft && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg",
              theme === "dark" 
                ? "bg-black/80 hover:bg-black text-white" 
                : "bg-white/80 hover:bg-white text-gray-900"
            )}
            onClick={() => scroll('left')}
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>
        )}

        {/* Botão direito */}
        {canScrollRight && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              "absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full shadow-lg",
              theme === "dark" 
                ? "bg-black/80 hover:bg-black text-white" 
                : "bg-white/80 hover:bg-white text-gray-900"
            )}
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>
        )}

        {/* Carrossel */}
        <div
          ref={scrollRef}
          onScroll={checkScrollButtons}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {category.modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function NetflixShowcase() {
  const { theme } = useTheme()

  return (
    <div className={cn(
      "min-h-screen py-8",
      theme === "dark" ? "bg-black" : "bg-gray-50"
    )}>
      <div className="container mx-auto px-4 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className={cn(
            "text-5xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent",
            theme === "dark" ? "" : ""
          )}>
            Stack Digital Academy
          </h1>
          <p className={cn(
            "text-xl max-w-2xl mx-auto",
            theme === "dark" ? "text-gray-400" : "text-gray-600"
          )}>
            Transforme sua vida com nossos módulos de aprendizado de alta qualidade
          </p>
        </motion.div>

        {/* Categorias */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CategoryRow category={category} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
