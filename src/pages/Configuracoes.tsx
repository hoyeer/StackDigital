import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "@/hooks/useTheme"
import { Bell, Moon, Sun, Globe, User, Shield, HelpCircle } from "lucide-react"

export function Configuracoes() {
  const { theme, setTheme } = useTheme()

  const settings = [
    {
      icon: User,
      title: "Informações Pessoais",
      description: "Atualize seus dados de perfil",
      fields: [
        { label: "Nome Completo", value: "João Silva", type: "text" },
        { label: "E-mail", value: "joao@stackdigital.com", type: "email" },
      ],
    },
    {
      icon: Bell,
      title: "Notificações",
      description: "Gerencie como você recebe notificações",
      options: [
        { label: "E-mail de novos conteúdos", enabled: true },
        { label: "E-mail de novas mensagens", enabled: true },
        { label: "Notificações da comunidade", enabled: false },
        { label: "Lembrete de aulas", enabled: true },
      ],
    },
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold">Configurações</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Personalize sua experiência na plataforma
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Theme Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {theme === "dark" ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
                Aparência
              </CardTitle>
              <CardDescription>
                Escolha o tema da interface
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setTheme("light")}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all hover:scale-105 ${
                    theme === "light"
                      ? "border-primary bg-primary/10"
                      : "border-border"
                  }`}
                >
                  <Sun className="h-8 w-8" />
                  <span className="text-sm font-medium">Claro</span>
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-all hover:scale-105 ${
                    theme === "dark"
                      ? "border-primary bg-primary/10"
                      : "border-border"
                  }`}
                >
                  <Moon className="h-8 w-8" />
                  <span className="text-sm font-medium">Escuro</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Language Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Idioma
              </CardTitle>
              <CardDescription>
                Selecione o idioma da plataforma
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-between rounded-lg border-2 border-primary bg-primary/10 p-4 text-left transition-all hover:scale-105">
                  <span className="font-medium">Português (Brasil)</span>
                  <span className="text-2xl">🇧🇷</span>
                </button>
                <button className="w-full flex items-center justify-between rounded-lg border-2 border-border p-4 text-left transition-all hover:scale-105 opacity-50">
                  <span className="font-medium">English (US)</span>
                  <span className="text-2xl">🇺🇸</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Personal Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Informações Pessoais
            </CardTitle>
            <CardDescription>
              Atualize seus dados de perfil
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nome Completo</label>
                <Input defaultValue="João Silva" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">E-mail</label>
                <Input type="email" defaultValue="joao@stackdigital.com" />
              </div>
            </div>
            <Button>Salvar Alterações</Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notificações
            </CardTitle>
            <CardDescription>
              Gerencie como você recebe notificações
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "E-mail de novos conteúdos", enabled: true },
              { label: "E-mail de novas mensagens", enabled: true },
              { label: "Notificações da comunidade", enabled: false },
              { label: "Lembrete de aulas", enabled: true },
            ].map((option, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg p-3 transition-all hover:bg-accent"
              >
                <span className="text-sm font-medium">{option.label}</span>
                <button
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    option.enabled ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      option.enabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Segurança
            </CardTitle>
            <CardDescription>
              Mantenha sua conta segura
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Alterar Senha
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Autenticação em Dois Fatores
            </Button>
            <Button variant="outline" className="w-full justify-start text-destructive">
              Excluir Conta
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Help */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Ajuda e Suporte
            </CardTitle>
            <CardDescription>
              Precisa de ajuda? Estamos aqui para você
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              Central de Ajuda
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Entrar em Contato
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Termos de Uso
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

