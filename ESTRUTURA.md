# 📁 Estrutura do Projeto - Stack Digital

## Visão Geral da Arquitetura

```
stack-digital/
│
├── public/                      # Arquivos públicos estáticos
│   └── vite.svg                # Logo do Vite
│
├── src/                         # Código fonte da aplicação
│   │
│   ├── components/              # Componentes reutilizáveis
│   │   └── ui/                 # Componentes UI (shadcn/ui)
│   │       ├── avatar.tsx      # Componente de avatar
│   │       ├── badge.tsx       # Badges e tags
│   │       ├── button.tsx      # Botões estilizados
│   │       ├── card.tsx        # Cards com variações
│   │       ├── input.tsx       # Campos de entrada
│   │       ├── progress.tsx    # Barras de progresso
│   │       └── tabs.tsx        # Sistema de abas
│   │
│   ├── hooks/                   # React Hooks customizados
│   │   ├── useAuth.tsx         # Hook de autenticação
│   │   └── useTheme.tsx        # Hook de tema (claro/escuro)
│   │
│   ├── layouts/                 # Layouts da aplicação
│   │   ├── MainLayout.tsx      # Layout principal
│   │   ├── Sidebar.tsx         # Barra lateral de navegação
│   │   └── Topbar.tsx          # Barra superior
│   │
│   ├── lib/                     # Utilitários e helpers
│   │   └── utils.ts            # Funções auxiliares (cn, etc)
│   │
│   ├── pages/                   # Páginas da aplicação
│   │   ├── Login.tsx           # Página de login
│   │   ├── Dashboard.tsx       # Dashboard principal
│   │   ├── Modulos.tsx         # Listagem de módulos
│   │   ├── ModuloDetalhes.tsx  # Detalhes de um módulo
│   │   ├── Comunidade.tsx      # Comunidade Stack
│   │   ├── Premiacoes.tsx      # Rankings e conquistas
│   │   ├── Perfil.tsx          # Perfil do usuário
│   │   └── Configuracoes.tsx   # Configurações
│   │
│   ├── App.tsx                  # Componente raiz com rotas
│   ├── main.tsx                 # Ponto de entrada
│   ├── index.css                # Estilos globais
│   └── vite-env.d.ts           # Tipos do Vite
│
├── .gitignore                   # Arquivos ignorados pelo Git
├── index.html                   # HTML principal
├── package.json                 # Dependências e scripts
├── postcss.config.js           # Configuração PostCSS
├── tailwind.config.js          # Configuração Tailwind
├── tsconfig.json               # Configuração TypeScript
├── tsconfig.node.json          # TypeScript config (Node)
├── vite.config.ts              # Configuração Vite
│
└── Documentação/
    ├── README.md               # Documentação principal
    ├── INSTALACAO.md           # Guia de instalação
    ├── CREDENCIAIS.md          # Informações de acesso
    ├── FEATURES.md             # Lista de funcionalidades
    └── ESTRUTURA.md            # Este arquivo
```

## 🎯 Componentes Principais

### App.tsx
- Gerenciamento de rotas com Wouter
- Sistema de rotas protegidas
- Redirecionamento automático

### MainLayout.tsx
- Estrutura base da aplicação
- Integra Sidebar e Topbar
- Container principal de conteúdo

### useAuth Hook
- Gerenciamento de autenticação
- Persistência de sessão
- Dados do usuário mock

### useTheme Hook
- Controle de tema claro/escuro
- Persistência no localStorage
- Transições suaves

## 📊 Fluxo de Dados

```
┌─────────────────────────────────────────────────┐
│                   main.tsx                      │
│  ┌───────────────────────────────────────────┐ │
│  │          ThemeProvider                     │ │
│  │  ┌─────────────────────────────────────┐  │ │
│  │  │        AuthProvider                  │  │ │
│  │  │  ┌───────────────────────────────┐  │  │ │
│  │  │  │          App                   │  │  │ │
│  │  │  │  ┌─────────────────────────┐  │  │  │ │
│  │  │  │  │      Router (Wouter)     │  │  │  │ │
│  │  │  │  │  ┌───────────────────┐  │  │  │  │ │
│  │  │  │  │  │   Pages/Routes    │  │  │  │  │ │
│  │  │  │  │  └───────────────────┘  │  │  │  │ │
│  │  │  │  └─────────────────────────┘  │  │  │ │
│  │  │  └───────────────────────────────┘  │  │ │
│  │  └─────────────────────────────────────┘  │ │
│  └───────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

## 🎨 Sistema de Temas

### Variáveis CSS (index.css)

**Tema Claro:**
- Background: #fefcfb
- Foreground: #1a1a1a
- Primary: #f76c04
- Secondary: #231006

**Tema Escuro:**
- Background: #0d0d0d
- Foreground: #f5f5f5
- Primary: #f76c04
- Secondary: #231006

### Implementação

1. Classe `.dark` no elemento root
2. Variáveis CSS com `hsl(var(--*))`
3. Transições automáticas com Tailwind

## 🔄 Sistema de Rotas

### Rotas Públicas
- `/` - Login (redireciona para /dashboard se autenticado)

### Rotas Protegidas
- `/dashboard` - Dashboard principal
- `/modulos` - Lista de módulos
- `/modulos/:id` - Detalhes do módulo
- `/comunidade` - Comunidade Stack
- `/premiacoes` - Rankings e conquistas
- `/perfil` - Perfil do usuário
- `/configuracoes` - Configurações

## 🧩 Componentes UI (shadcn/ui)

Todos os componentes seguem o padrão:
- Variantes configuráveis
- Suporte a `className` para customização
- Totalmente tipados com TypeScript
- Acessibilidade incorporada
- Responsivos por padrão

### Componentes Implementados:

1. **Button** - Botões com múltiplas variantes
2. **Card** - Cards com Header, Content, Footer
3. **Input** - Campos de entrada estilizados
4. **Avatar** - Avatar com imagem e fallback
5. **Badge** - Tags e badges coloridas
6. **Progress** - Barras de progresso animadas
7. **Tabs** - Sistema de abas interativo

## 🚀 Build e Deploy

### Desenvolvimento
```bash
npm run dev  # Inicia servidor em http://localhost:5173
```

### Produção
```bash
npm run build  # Cria build otimizado em /dist
npm run preview  # Preview do build
```

### Deploy
O build gera arquivos estáticos em `/dist` que podem ser hospedados em:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Qualquer servidor web estático

## 📦 Dependências Principais

**Produção:**
- react: ^18.2.0
- react-dom: ^18.2.0
- wouter: ^3.0.0
- framer-motion: ^10.16.16
- lucide-react: ^0.294.0
- tailwind-merge: ^2.2.0
- clsx: ^2.0.0

**Desenvolvimento:**
- vite: ^5.0.8
- typescript: ^5.2.2
- @vitejs/plugin-react: ^4.2.1
- tailwindcss: ^3.4.0
- postcss: ^8.4.32
- autoprefixer: ^10.4.16

## 🔐 Segurança

### Boas Práticas Implementadas:
- Validação de tipos com TypeScript
- Sanitização de inputs
- Rotas protegidas
- localStorage para sessão (temporário)

### Próximas Implementações:
- JWT para autenticação real
- HTTPS obrigatório
- Rate limiting
- CORS configurado
- Validação no backend

