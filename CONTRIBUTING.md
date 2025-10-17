# 🤝 Guia de Contribuição - Stack Digital

Obrigado por considerar contribuir com o Stack Digital! Este documento fornece diretrizes para contribuir com o projeto.

---

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Contribuir](#como-contribuir)
3. [Padrões de Código](#padrões-de-código)
4. [Processo de Pull Request](#processo-de-pull-request)
5. [Reportar Bugs](#reportar-bugs)
6. [Sugerir Melhorias](#sugerir-melhorias)
7. [Desenvolvimento Local](#desenvolvimento-local)

---

## 📜 Código de Conduta

### Nosso Compromisso

Comprometemo-nos a tornar a participação neste projeto uma experiência livre de assédio para todos, independentemente de:
- Idade
- Deficiência
- Etnia
- Identidade de gênero
- Nível de experiência
- Nacionalidade
- Aparência pessoal
- Raça
- Religião
- Orientação sexual

### Comportamento Esperado

- Use linguagem acolhedora e inclusiva
- Respeite diferentes pontos de vista
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

### Comportamento Inaceitável

- Uso de linguagem ou imagens sexualizadas
- Trolling, comentários insultuosos/depreciativos
- Assédio público ou privado
- Publicar informações privadas de terceiros
- Outras condutas antiéticas ou não profissionais

---

## 🚀 Como Contribuir

### 1. Encontre uma Issue

- Verifique as [Issues abertas](https://github.com/stack-digital/issues)
- Procure por labels como `good first issue` ou `help wanted`
- Comente na issue que deseja trabalhar nela

### 2. Fork o Repositório

```bash
# Clone seu fork
git clone https://github.com/SEU-USUARIO/stack-digital.git

# Entre no diretório
cd stack-digital

# Adicione o repositório original como upstream
git remote add upstream https://github.com/stack-digital/stack-digital.git
```

### 3. Crie uma Branch

```bash
# Atualize sua branch main
git checkout main
git pull upstream main

# Crie uma nova branch
git checkout -b feature/minha-feature
# ou
git checkout -b fix/meu-bug-fix
```

### 4. Faça suas Mudanças

- Escreva código limpo e legível
- Siga os padrões do projeto
- Adicione comentários quando necessário
- Teste suas mudanças

### 5. Commit

```bash
# Adicione seus arquivos
git add .

# Faça commit com mensagem descritiva
git commit -m "feat: adiciona funcionalidade X"
```

### 6. Push

```bash
# Envie para seu fork
git push origin feature/minha-feature
```

### 7. Abra um Pull Request

- Vá para o repositório original no GitHub
- Clique em "New Pull Request"
- Selecione sua branch
- Preencha o template do PR
- Aguarde review

---

## 📝 Padrões de Código

### TypeScript

```typescript
// ✅ Bom
interface User {
  id: string
  name: string
  email: string
}

function getUser(id: string): User {
  // implementação
}

// ❌ Evite
function getUser(id: any): any {
  // implementação
}
```

### React Components

```typescript
// ✅ Bom - Functional Component com TypeScript
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: "primary" | "secondary"
}

export function Button({ label, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {label}
    </button>
  )
}

// ❌ Evite props sem tipo
export function Button(props: any) {
  return <button>{props.label}</button>
}
```

### Nomenclatura

```typescript
// Componentes - PascalCase
export function UserProfile() {}

// Funções - camelCase
function getUserData() {}

// Constantes - UPPER_SNAKE_CASE
const MAX_ITEMS = 100

// Variáveis - camelCase
const userName = "João"

// Interfaces/Types - PascalCase
interface UserData {}
type UserRole = "admin" | "user"

// Arquivos de componentes - PascalCase
// UserProfile.tsx

// Arquivos utilitários - camelCase
// formatDate.ts
```

### Imports

```typescript
// Ordem dos imports:
// 1. React e bibliotecas externas
import { useState } from "react"
import { motion } from "framer-motion"

// 2. Imports internos (absolutos com @/)
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"

// 3. Imports relativos
import { helper } from "./utils"

// 4. Estilos (se houver)
import "./styles.css"
```

### Tailwind CSS

```typescript
// ✅ Bom - Use cn() para classes condicionais
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  isActive && "active-class",
  variant === "primary" && "primary-class"
)} />

// ✅ Bom - Agrupe classes relacionadas
<div className="
  flex items-center justify-center
  rounded-lg border border-gray-300
  p-4 shadow-md
  hover:shadow-lg hover:scale-105
  transition-all duration-300
" />

// ❌ Evite inline styles
<div style={{ color: "red", padding: "20px" }} />
```

### Comentários

```typescript
// ✅ Bom - Explique o "porquê", não o "o quê"
// Prevent double submission while API call is in progress
const [isSubmitting, setIsSubmitting] = useState(false)

// ✅ Bom - JSDoc para funções públicas
/**
 * Calcula o progresso do usuário baseado nas aulas completadas
 * @param completedLessons - Número de aulas concluídas
 * @param totalLessons - Total de aulas no módulo
 * @returns Porcentagem de progresso (0-100)
 */
function calculateProgress(completedLessons: number, totalLessons: number): number {
  return (completedLessons / totalLessons) * 100
}

// ❌ Evite comentários óbvios
// Set name to John
const name = "John"
```

---

## 🔄 Processo de Pull Request

### Checklist Antes de Abrir PR

- [ ] Código segue os padrões do projeto
- [ ] Não há erros de TypeScript
- [ ] Não há warnings do ESLint
- [ ] Build passa sem erros (`npm run build`)
- [ ] Testei localmente (`npm run dev`)
- [ ] Comentários foram adicionados onde necessário
- [ ] Documentação foi atualizada (se aplicável)
- [ ] Mensagem de commit segue o padrão

### Template de PR

```markdown
## Descrição
[Descreva as mudanças]

## Tipo de Mudança
- [ ] Bug fix
- [ ] Nova feature
- [ ] Breaking change
- [ ] Documentação

## Como Testar
1. [Passo 1]
2. [Passo 2]
3. [Passo 3]

## Screenshots (se aplicável)
[Adicione screenshots]

## Checklist
- [ ] Código testado localmente
- [ ] Sem erros de lint
- [ ] Build passou
- [ ] Documentação atualizada
```

### Padrão de Commits (Conventional Commits)

```bash
# Features
feat: adiciona página de certificados
feat(auth): implementa login com Google

# Bug Fixes
fix: corrige bug no sistema de XP
fix(dashboard): resolve problema de loading infinito

# Documentação
docs: atualiza README com novas instruções
docs(api): adiciona exemplos de uso

# Estilos (formatação, não CSS)
style: formata código com Prettier

# Refatoração
refactor: simplifica lógica do useAuth
refactor(components): extrai lógica para custom hook

# Performance
perf: otimiza carregamento de imagens

# Testes
test: adiciona testes para Dashboard

# Build/CI
build: atualiza dependências
ci: adiciona workflow de deploy

# Outros
chore: atualiza .gitignore
chore(deps): bump react to 18.3.0
```

---

## 🐛 Reportar Bugs

### Antes de Reportar

1. Verifique se já existe uma issue similar
2. Certifique-se de estar usando a versão mais recente
3. Tente reproduzir o bug

### Template de Bug Report

```markdown
## Descrição do Bug
[Descrição clara e concisa]

## Para Reproduzir
1. Vá para '...'
2. Clique em '...'
3. Veja o erro

## Comportamento Esperado
[O que deveria acontecer]

## Comportamento Atual
[O que está acontecendo]

## Screenshots
[Se aplicável]

## Ambiente
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Versão: [e.g. 1.0.0]

## Informações Adicionais
[Qualquer contexto adicional]
```

---

## 💡 Sugerir Melhorias

### Template de Feature Request

```markdown
## Problema
[Qual problema esta feature resolve?]

## Solução Proposta
[Como você gostaria que funcionasse?]

## Alternativas Consideradas
[Outras soluções que você pensou?]

## Informações Adicionais
[Screenshots, mockups, etc]
```

---

## 💻 Desenvolvimento Local

### Setup Inicial

```bash
# 1. Clone o repositório
git clone https://github.com/stack-digital/stack-digital.git

# 2. Entre no diretório
cd stack-digital

# 3. Instale dependências
npm install

# 4. Inicie o servidor
npm run dev
```

### Estrutura de Pastas

```
src/
├── components/    # Componentes reutilizáveis
├── hooks/        # React Hooks customizados
├── layouts/      # Layouts da aplicação
├── lib/          # Utilitários
├── pages/        # Páginas
└── App.tsx       # Componente raiz
```

### Adicionar Nova Página

```typescript
// 1. Criar arquivo em src/pages/MinhaPage.tsx
export function MinhaPage() {
  return <div>Minha Nova Página</div>
}

// 2. Adicionar rota em src/App.tsx
<Route path="/minha-page">
  <ProtectedRoute component={MinhaPage} />
</Route>

// 3. Adicionar link na Sidebar
{ icon: Icon, label: "Minha Página", path: "/minha-page" }
```

### Adicionar Novo Componente UI

```typescript
// 1. Criar em src/components/ui/meu-componente.tsx
export function MeuComponente() {
  return <div>Componente</div>
}

// 2. Usar em qualquer lugar
import { MeuComponente } from "@/components/ui/meu-componente"
```

---

## 🎯 Áreas que Precisam de Ajuda

### Alta Prioridade
- [ ] Testes automatizados (Jest + Testing Library)
- [ ] Documentação de componentes (Storybook)
- [ ] Acessibilidade (ARIA labels, keyboard navigation)
- [ ] Internacionalização (i18n)

### Média Prioridade
- [ ] Otimização de performance
- [ ] PWA (Service Worker)
- [ ] Animações adicionais
- [ ] Dark mode improvements

### Baixa Prioridade
- [ ] Temas customizáveis
- [ ] Mais ícones e ilustrações
- [ ] Easter eggs

---

## 📚 Recursos Úteis

### Documentação
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion)
- [shadcn/ui](https://ui.shadcn.com)

### Ferramentas
- [VS Code](https://code.visualstudio.com)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

---

## ❓ Dúvidas?

- Abra uma [Discussion](https://github.com/stack-digital/discussions)
- Entre em contato: dev@stackdigital.com
- Discord: [Stack Digital Community](https://discord.gg/stackdigital)

---

**Obrigado por contribuir com o Stack Digital!** 🚀

*Stack Digital - Transformando conhecimento em resultados*

