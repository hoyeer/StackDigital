import { motion } from "framer-motion"
import { useState } from "react"
import { Link } from "wouter"
import { 
  Star,
  Play,
  ChevronUp,
  ChevronDown,
  BookOpen,
  Clock
} from "lucide-react"
import { useTheme } from "@/hooks/useTheme"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MainLayout } from "@/layouts/MainLayout"

interface Module {
  id: number
  title: string
  description: string
  image: string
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
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop&q=80",
    progress: 0,
    lessons: 15,
    completedLessons: 0,
    locked: false,
    duration: "6h 30min",
    category: "Tecnologia",
    featured: true,
    difficulty: "Avançado",
    rating: 4.8
  }
]


function ModuleThumbnail({ module, index }: { module: Module, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex-shrink-0 w-64 cursor-pointer group"
    >
      <Link href={`/modulos/${module.id}`}>
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 to-black border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 group-hover:scale-105">
          {/* Module Image */}
          <div className="relative h-40 overflow-hidden">
            <img
              src={module.image}
              alt={module.title}
              className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Module Number */}
            <div className="absolute top-3 left-3">
              <Badge className="bg-orange-500 text-white border-0 font-bold">
                MÓDULO {module.id}
              </Badge>
            </div>

            {/* Progress Indicator */}
            {module.progress > 0 && (
              <div className="absolute bottom-3 left-3 right-3">
                <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 transition-all duration-300"
                    style={{ width: `${module.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Module Info */}
          <div className="p-4 space-y-2">
            <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-orange-400 transition-colors">
              {module.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>{module.lessons} aulas</span>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                <span>{module.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function CyberModuleLayout() {
  const { theme } = useTheme()
  const [showAllSections, setShowAllSections] = useState(false)
  const [currentModule] = useState(modules[0]) // Primeiro módulo como exemplo

  return (
    <MainLayout>
      <div className="min-h-screen bg-black text-white overflow-hidden">
        {/* Main Content */}
        <div className="min-h-screen relative">
          {/* Main Content Area */}
          <div className="pt-8 pr-6 pl-8 pb-6">
            {/* Course Details */}
            <div className="space-y-6 mb-8">
              {/* Rating and Actions */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={cn(
                        "h-5 w-5",
                        i < Math.floor(currentModule.rating) 
                          ? "text-orange-500 fill-current" 
                          : "text-gray-600"
                      )} 
                    />
                  ))}
                  <span className="text-gray-400 ml-2">{currentModule.rating}</span>
                </div>
                
                <Button variant="outline" size="sm" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10">
                  <Star className="h-4 w-4 mr-2" />
                  Avaliar este curso
                </Button>
                
                <Button variant="outline" size="sm" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Comunidade
                </Button>
              </div>

              {/* Course Title and Description */}
              <div className="space-y-4">
                <h1 className="text-4xl font-bold text-white leading-tight">
                  {currentModule.title}
                </h1>
                <p className="text-xl text-gray-300 max-w-3xl">
                  {currentModule.description}
                </p>
              </div>

              {/* Start Course Section */}
              <div className="bg-black/60 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <Play className="h-6 w-6 text-orange-400" />
                  <span className="text-lg font-semibold text-white">Iniciar curso:</span>
                </div>
                <div className="space-y-2 text-gray-300">
                  <div>Módulo 1 - Introdução</div>
                  <div>Aula 1 - Introdução ao Curso</div>
                </div>
              </div>

              {/* View All Sections */}
              <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-orange-500/20 overflow-hidden">
                <button
                  onClick={() => setShowAllSections(!showAllSections)}
                  className="w-full p-4 flex items-center justify-between hover:bg-orange-500/5 transition-colors"
                >
                  <span className="text-lg font-semibold text-white">Ver todas as seções</span>
                  {showAllSections ? (
                    <ChevronUp className="h-5 w-5 text-orange-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-orange-400" />
                  )}
                </button>
                
                {showAllSections && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4 space-y-2"
                  >
                    {modules.slice(0, 4).map((module, index) => (
                      <div key={module.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-900/50 border border-gray-700">
                        <div>
                          <div className="font-medium text-white">Módulo {module.id} - {module.title}</div>
                          <div className="text-sm text-gray-400">{module.lessons} aulas • {module.duration}</div>
                        </div>
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                          {module.progress}%
                        </Badge>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Featured Modules Carousel */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Módulos em Destaque</h2>
              
              <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
                {modules.map((module, index) => (
                  <ModuleThumbnail key={module.id} module={module} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-orange-500/5" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/3 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
