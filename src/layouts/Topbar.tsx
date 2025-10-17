import { Bell, Moon, Sun } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { useTheme } from "@/hooks/useTheme"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

export function Topbar() {
  const { user } = useAuth()
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed right-0 top-0 z-30 h-16 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60"
      style={{ left: "16rem" }}
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Search or Breadcrumb */}
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Bem-vindo de volta!</h2>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* XP Display */}
          <div className="flex items-center gap-2">
            <Badge variant="default" className="text-xs">
              Nível {user?.level}
            </Badge>
            <span className="text-sm font-medium text-muted-foreground">
              {user?.xp} XP
            </span>
          </div>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:scale-110"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="hover:scale-110">
            <Bell className="h-5 w-5" />
          </Button>

          {/* User Avatar */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <Avatar className="h-10 w-10 border-2 border-primary">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

