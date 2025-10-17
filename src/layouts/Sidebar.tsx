import { Link, useLocation } from "wouter"
import { Home, BookOpen, Users, Trophy, User, Settings, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/useAuth"
import { useTheme } from "@/hooks/useTheme"
import { motion } from "framer-motion"

const menuItems = [
  { icon: Home, label: "Início", path: "/dashboard" },
  { icon: BookOpen, label: "Módulos", path: "/modulos" },
  { icon: Users, label: "Comunidade", path: "/comunidade" },
  { icon: Trophy, label: "Premiações", path: "/premiacoes" },
  { icon: User, label: "Perfil", path: "/perfil" },
  { icon: Settings, label: "Configurações", path: "/configuracoes" },
]

export function Sidebar() {
  const [location] = useLocation()
  const { logout } = useAuth()
  const { theme } = useTheme()

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={cn(
        "fixed left-0 top-0 z-40 h-screen w-64 border-r backdrop-blur-sm",
        theme === "dark" 
          ? "border-white/10 bg-black/90" 
          : "border-gray-200 bg-white/90"
      )}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className={cn(
          "flex h-20 items-center justify-center border-b px-6",
          theme === "dark" ? "border-white/10" : "border-gray-200"
        )}>
          <img 
            src="/logo2.png" 
            alt="Stack Digital" 
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Menu Items */}
        <nav className="flex-1 space-y-2 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location === item.path

            return (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:scale-105",
                    isActive
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                      : theme === "dark"
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </a>
              </Link>
            )
          })}
        </nav>

        {/* Logout Button */}
        <div className={cn(
          "border-t p-4",
          theme === "dark" ? "border-white/10" : "border-gray-200"
        )}>
          <button
            onClick={logout}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-red-500/20 hover:text-red-400 hover:scale-105",
              theme === "dark" 
                ? "text-white/70" 
                : "text-gray-700 hover:bg-red-50"
            )}
          >
            <LogOut className="h-5 w-5" />
            Sair
          </button>
        </div>
      </div>
    </motion.aside>
  )
}

