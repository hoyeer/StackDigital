import { useState } from "react"
import { useLocation } from "wouter"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/useAuth"

export function CadastroForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [, setLocation] = useLocation()
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você pode implementar a lógica de cadastro
    // Por enquanto, vamos simular o cadastro e redirecionar para o login
    console.log("Cadastro realizado:", { name, email, password })
    setLocation("/login")
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden bg-black/80 backdrop-blur-sm border-white/10">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <img 
                  src="/logo2.png" 
                  alt="Stack Digital" 
                  className="w-32 h-32 -mb-2 object-contain"
                />
                <h1 className="text-2xl font-bold text-white">Crie sua conta</h1>
                <p className="text-balance text-white/70">
                  Junte-se à comunidade Stack Digital
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-white">Nome completo</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Digite seu nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-black/60 border-white/10 text-white placeholder:text-white/50"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-white">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black/60 border-white/10 text-white placeholder:text-white/50"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password" className="text-white">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-black/60 border-white/10 text-white placeholder:text-white/50"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirmPassword" className="text-white">Confirmar senha</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirme sua senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-black/60 border-white/10 text-white placeholder:text-white/50"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                Criar conta
              </Button>
              <div className="text-center text-sm text-white/70">
                Já tem uma conta?{" "}
                <a href="/login" className="underline underline-offset-4 text-orange-500 hover:text-orange-400">
                  Faça login
                </a>
              </div>
            </div>
          </form>
          <div className="relative hidden bg-muted md:block">
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60"
              alt="Stack Digital"
              className="absolute inset-0 h-full w-full object-cover brightness-[0.3] grayscale"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-white/60 [&_a]:underline [&_a]:underline-offset-4 [&_a]:text-orange-500 hover:[&_a]:text-orange-400">
        Ao clicar em continuar, você concorda com nossos <a href="#">Termos de Serviço</a>{" "}
        e <a href="#">Política de Privacidade</a>.
      </div>
    </div>
  )
}
