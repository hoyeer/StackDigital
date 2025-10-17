# 🔧 Comandos Úteis - Stack Digital

## 📦 NPM Scripts

### Desenvolvimento
```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Servidor será iniciado em: http://localhost:5173
# Hot reload automático ao salvar arquivos
```

### Build
```bash
# Criar build de produção
npm run build

# Arquivos gerados em: ./dist
# Otimizado e minificado
```

### Preview
```bash
# Visualizar build de produção localmente
npm run preview

# Testa o build antes do deploy
```

### Linting
```bash
# Verificar erros de código
npm run lint

# Verifica TypeScript e ESLint
```

---

## 🔄 Gestão de Dependências

### Instalar Dependências
```bash
# Instalar todas as dependências
npm install

# Instalar dependência específica
npm install nome-do-pacote

# Instalar dependência de desenvolvimento
npm install -D nome-do-pacote
```

### Atualizar Dependências
```bash
# Verificar atualizações disponíveis
npm outdated

# Atualizar todas (patch e minor)
npm update

# Atualizar para versões maiores (cuidado!)
npm install nome-do-pacote@latest
```

### Remover Dependências
```bash
# Remover pacote
npm uninstall nome-do-pacote

# Remover e atualizar package.json
npm uninstall --save nome-do-pacote
```

---

## 🧹 Limpeza e Reset

### Limpar Cache
```bash
# Limpar cache do npm
npm cache clean --force

# Limpar node_modules e reinstalar
rm -rf node_modules
npm install
```

### Reset Completo
```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

# Linux/Mac
rm -rf node_modules package-lock.json
npm install
```

---

## 🐛 Debug e Troubleshooting

### Verificar Versão do Node
```bash
# Versão do Node.js
node --version

# Versão do npm
npm --version

# Deve ser Node 18+ e npm 9+
```

### Logs Detalhados
```bash
# Executar com logs completos
npm run dev --verbose

# Ver erros de build detalhados
npm run build --verbose
```

### Verificar Porta em Uso
```bash
# Windows
netstat -ano | findstr :5173

# Linux/Mac
lsof -i :5173
```

### Matar Processo na Porta
```bash
# Windows
taskkill /PID <numero-do-pid> /F

# Linux/Mac
kill -9 <numero-do-pid>
```

---

## 📦 Adicionar Novos Componentes shadcn/ui

### Exemplo: Adicionar Dialog
```bash
# Se estivesse usando CLI do shadcn
npx shadcn-ui@latest add dialog

# Neste projeto, criar manualmente em:
# src/components/ui/dialog.tsx
```

---

## 🔍 Análise de Bundle

### Tamanho do Build
```bash
# Ver tamanho dos arquivos
npm run build

# Resultado mostra:
# - Tamanho de cada chunk
# - Tamanho total
# - Compressão gzip
```

### Análise Visual (opcional)
```bash
# Instalar ferramenta
npm install -D rollup-plugin-visualizer

# Adicionar ao vite.config.ts e rodar build
# Gera arquivo stats.html com visualização
```

---

## 🚀 Deploy

### Build para Produção
```bash
# 1. Criar build
npm run build

# 2. Testar build localmente
npm run preview

# 3. Deploy da pasta /dist
# Copiar conteúdo de /dist para seu servidor
```

### Deploy Automático

#### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy de produção
vercel --prod
```

#### Netlify
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy de produção
netlify deploy --prod
```

---

## 🔐 Variáveis de Ambiente

### Criar arquivo .env
```bash
# Criar na raiz do projeto
touch .env.local

# Adicionar variáveis (exemplo futuro)
VITE_API_URL=https://api.stackdigital.com
VITE_API_KEY=sua-chave-aqui
```

### Usar no código
```typescript
// Acessar variável
const apiUrl = import.meta.env.VITE_API_URL

// Sempre prefixar com VITE_ para Vite expor
```

---

## 🎨 Tailwind

### Recompilar Tailwind
```bash
# Já incluído no npm run dev
# Mas caso precise:
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

### Ver Classes Geradas
```bash
# Build CSS completo
npx tailwindcss -i ./src/index.css -o ./debug.css --watch
```

---

## 📊 Performance

### Lighthouse
```bash
# Instalar Lighthouse CLI
npm install -g lighthouse

# Rodar análise
lighthouse http://localhost:5173 --view
```

### Bundle Analysis
```bash
# Instalar
npm install -D vite-plugin-bundle-analyzer

# Adicionar ao vite.config.ts
# import { analyzer } from 'vite-plugin-bundle-analyzer'
# plugins: [react(), analyzer()]
```

---

## 🧪 Testes (Preparado para futuro)

### Jest (exemplo futuro)
```bash
# Instalar
npm install -D jest @testing-library/react

# Rodar testes
npm test

# Coverage
npm test -- --coverage
```

---

## 📱 Mobile Development

### Visualizar em Dispositivos
```bash
# Vite mostra endereço de rede local
# Exemplo: http://192.168.1.100:5173

# Acessar do celular na mesma rede
# Digite o endereço no navegador mobile
```

---

## 🔄 Git

### Comandos Básicos
```bash
# Inicializar repo (se não feito)
git init

# Adicionar arquivos
git add .

# Commit
git commit -m "feat: implementa Stack Digital completo"

# Push
git push origin main
```

### GitFlow
```bash
# Criar branch de feature
git checkout -b feature/nova-funcionalidade

# Voltar para main
git checkout main

# Merge
git merge feature/nova-funcionalidade
```

---

## 💡 Dicas Úteis

### Abrir no Navegador Automaticamente
Adicionar ao `vite.config.ts`:
```typescript
export default defineConfig({
  // ...
  server: {
    open: true, // Abre automaticamente
    port: 5173
  }
})
```

### Hot Reload Mais Rápido
```bash
# Desabilitar sourcemaps em dev (mais rápido)
# vite.config.ts
build: {
  sourcemap: false
}
```

### Usar HTTPS Localmente
```bash
# Instalar mkcert
# vite.config.ts
server: {
  https: true
}
```

---

## 📞 Suporte

Em caso de dúvidas ou problemas:
1. Verificar documentação: README.md
2. Ver estrutura: ESTRUTURA.md
3. Consultar features: FEATURES.md
4. Verificar instalação: INSTALACAO.md

