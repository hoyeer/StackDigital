# 🚀 Guia de Instalação - Stack Digital

## Pré-requisitos

- Node.js versão 18 ou superior
- npm ou yarn

## Passo a Passo

### 1. Instalar Dependências

```bash
npm install
```

### 2. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

O servidor será iniciado em `http://localhost:5173`

### 3. Acessar a Aplicação

1. Abra seu navegador em `http://localhost:5173`
2. Faça login com qualquer e-mail e senha válidos (sistema mock)
3. Explore a plataforma!

## 🔧 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

## 📱 Navegação

Após o login, você terá acesso a:

- **Dashboard**: Visão geral do seu progresso
- **Módulos**: 8 módulos de aprendizado completos
- **Comunidade**: Interaja com outros membros
- **Premiações**: Rankings e conquistas
- **Perfil**: Suas estatísticas e progresso
- **Configurações**: Personalize sua experiência

## 🎨 Temas

Clique no ícone de sol/lua no canto superior direito para alternar entre tema claro e escuro.

## 💾 Dados

Os dados são salvos no localStorage do navegador. Para resetar:

1. Abra o DevTools (F12)
2. Vá em Application > Local Storage
3. Limpe os dados de `stack-digital-user` e `stack-digital-theme`

## ⚠️ Problemas Comuns

### Porta 5173 já está em uso

```bash
# No Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# No Linux/Mac
lsof -ti:5173 | xargs kill -9
```

### Erro de módulos não encontrados

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 🆘 Suporte

Para problemas ou dúvidas, consulte a documentação no arquivo README.md

