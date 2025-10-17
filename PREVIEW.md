# 🎨 Preview Visual - Stack Digital

## 🖥️ Telas da Aplicação

### 1. Login
**Rota:** `/`

**Elementos:**
- Card centralizado com logo Stack Digital
- Campo de e-mail
- Campo de senha
- Botão laranja "Entrar"
- Link "Esqueci minha senha"
- Gradiente de fundo com cores da marca

**Experiência:**
- Animação de entrada suave
- Efeito de escala no card
- Transição para dashboard após login

---

### 2. Dashboard
**Rota:** `/dashboard`

**Layout:**
- Sidebar à esquerda (fixa)
- Topbar no topo
- Conteúdo principal centralizado

**Seções:**
1. **Saudação:** "Olá, [Nome]!"
2. **Cards de Estatísticas:** 
   - Aulas Concluídas (45/120)
   - Conquistas (12/30)
   - Módulos Completos (3/8)
   - Sequência Diária (7 dias)
3. **Progresso de XP:** 
   - Barra de progresso visual
   - 2450 / 3000 XP para próximo nível
4. **Atividade Recente:**
   - Últimas ações com timestamps
5. **Progresso dos Módulos:**
   - Lista com barras de progresso

**Cores Destacadas:**
- Cards com hover:scale-105
- Laranja #f76c04 nos ícones principais
- Badges com nível do usuário

---

### 3. Módulos
**Rota:** `/modulos`

**Grid de Cards (2 colunas):**

Cada módulo exibe:
- Título em destaque
- Descrição curta
- Número de aulas e duração
- Barra de progresso
- Badge com % de conclusão
- Ícone de status (Play, Check ou Lock)
- Botão de ação (Começar/Continuar/Revisar)

**8 Módulos:**
1. Mentalidade Empreendedora (100%)
2. Dropshipping (75%)
3. Tráfego Pago (60%)
4. Criativos que Vendem (40%)
5. Clonagem Estratégica (0%)
6. VibeCoding (0%)
7. Automação e IA (0%)
8. Bônus Exclusivos (0%)

**Interações:**
- Hover escala o card
- Click abre detalhes do módulo

---

### 4. Detalhes do Módulo
**Rota:** `/modulos/:id`

**Cabeçalho:**
- Botão "Voltar"
- Título do módulo
- Descrição
- Badge de progresso

**Lista de Aulas:**
- Cards clicáveis
- Ícone de status (Check/Play/Lock)
- Título da aula
- Duração
- Botão "Assistir" ou "Revisar"

**Sistema de Bloqueio:**
- Primeira aula sempre aberta
- Próximas desbloqueiam ao completar anterior

---

### 5. Comunidade
**Rota:** `/comunidade`

**Layout Tipo Reddit/Twitter:**

**Estatísticas do Topo:**
- Membros Online: 342
- Posts Hoje: 89
- Trending: 12

**Feed de Posts (2/3 da tela):**
Cada post contém:
- Avatar do autor
- Nome e nível
- Tempo ("2h atrás")
- Conteúdo do post
- Botões de ação:
  - Curtir (com contador)
  - Comentar (com contador)
  - Compartilhar (com contador)

**Sidebar Direita (1/3):**
- Box "Criar Post"
- Top Contribuidores (top 5)
- Regras da Comunidade

**Interações:**
- Curtir muda cor e incrementa contador
- Hover nos cards

---

### 6. Premiações
**Rota:** `/premiacoes`

**Seção 1: Estatísticas Pessoais**
Card destacado com gradiente:
- Posição no ranking (#23)
- XP Total (2450)
- Conquistas (12)
- Aulas Completas (45)

**Seção 2: Ranking Semanal**
Top 5 usuários:
- #1 com coroa dourada
- #2 com prata
- #3 com bronze
- Avatar, nome, nível e XP
- Badge de XP

**Seção 3: Conquistas**
Grid de medalhas:
- Ícone colorido por raridade
- Título da conquista
- Descrição
- Badge de raridade
- Desbloqueadas coloridas
- Bloqueadas em escala de cinza

**Raridades:**
- Comum: cinza
- Raro: azul
- Épico: roxo
- Lendário: dourado

---

### 7. Perfil
**Rota:** `/perfil`

**Cabeçalho do Perfil:**
Card com gradiente contendo:
- Avatar grande (128x128px)
- Nome completo
- E-mail
- Badge de nível
- Badge de XP
- Barra de progresso para próximo nível
- Botão "Editar Perfil"

**Cards de Estatísticas (4 colunas):**
- Aulas Assistidas
- Conquistas
- Módulos Completos
- Sequência Atual

**Grid (2 colunas):**

**Coluna 1: Atividade Recente**
- Lista de ações com datas
- Badge de XP ganho

**Coluna 2: Estatísticas de Aprendizado**
- Progresso por módulo
- Barras de progresso
- Progresso geral no final

---

### 8. Configurações
**Rota:** `/configuracoes`

**Cards Organizados:**

1. **Aparência:**
   - Botão Tema Claro
   - Botão Tema Escuro
   - Seleção visual

2. **Idioma:**
   - PT-BR (selecionado)
   - EN-US (desabilitado)

3. **Informações Pessoais:**
   - Campos: Nome e E-mail
   - Botão "Salvar"

4. **Notificações:**
   - Toggle switches para:
     - E-mails de conteúdo
     - E-mails de mensagens
     - Notificações da comunidade
     - Lembrete de aulas

5. **Segurança:**
   - Alterar Senha
   - Autenticação 2FA
   - Excluir Conta (vermelho)

6. **Ajuda e Suporte:**
   - Central de Ajuda
   - Contato
   - Termos de Uso

---

## 🎨 Elementos de Design Consistentes

### Sidebar (Fixa à Esquerda)
- Logo "Stack Digital" no topo
- Menu com ícones:
  - Início
  - Módulos
  - Comunidade
  - Premiações
  - Perfil
  - Configurações
- Item ativo em laranja
- Botão "Sair" na parte inferior

### Topbar (Fixa no Topo)
- Saudação do lado esquerdo
- Lado direito:
  - Badge de nível
  - XP atual
  - Toggle tema (sol/lua)
  - Ícone de notificações
  - Avatar com nome e e-mail

### Cores e Efeitos
- **Primária:** #f76c04 (laranja)
- **Secundária:** #231006 (marrom)
- **Hover:** scale(1.05)
- **Transições:** 0.3s ease
- **Bordas:** rounded-2xl (16px)
- **Sombras:** shadow-md

### Animações (Framer Motion)
- Entrada: fade + translateY
- Stagger children nos grids
- Hover: scale e color
- Page transitions suaves

### Responsividade
- Desktop: Layout completo com sidebar
- Tablet: Sidebar adaptável
- Mobile: Menu hamburger (preparado)

---

## 🌓 Temas

### Tema Claro
- Background: #fefcfb (creme claro)
- Texto: #1a1a1a (quase preto)
- Cards: branco
- Borders: cinza claro

### Tema Escuro
- Background: #0d0d0d (preto)
- Texto: #f5f5f5 (branco suave)
- Cards: #1a1a1a
- Borders: cinza escuro

**Transição entre temas:** Instantânea com classes CSS

---

## 📱 Estados Interativos

### Botões
- Default: bg-primary
- Hover: opacity-90 + scale-105
- Active: scale-95
- Disabled: opacity-50

### Cards
- Default: shadow-md
- Hover: shadow-lg + scale-105
- Active: mantém estado

### Inputs
- Default: border-input
- Focus: ring-2 ring-primary
- Error: border-red-500

### Links
- Default: text-primary
- Hover: underline
- Active: opacity-80

---

## ✨ Microinterações

1. **Login bem-sucedido:**
   - Card faz scale up
   - Fade out
   - Redirect para dashboard

2. **Conclusão de aula:**
   - Ícone muda para check verde
   - Animação de confete (preparado)
   - Toast de +100 XP

3. **Like em post:**
   - Coração fica vermelho
   - Animação de scale
   - Contador incrementa

4. **Troca de tema:**
   - Ícone rotaciona
   - Cores mudam suavemente
   - localStorage atualizado

5. **Hover em cards:**
   - Escala aumenta
   - Sombra fica mais forte
   - Transição suave

---

## 🎯 Fluxo de Usuário Ideal

1. **Acesso:** Login → Dashboard
2. **Aprendizado:** Dashboard → Módulos → Aula
3. **Social:** Dashboard → Comunidade → Post
4. **Progresso:** Dashboard → Perfil → Estatísticas
5. **Competição:** Dashboard → Premiações → Ranking
6. **Personalização:** Qualquer página → Configurações

---

## 🔮 Próximas Melhorias Visuais

- Animações de confete ao completar módulo
- Skeleton loaders
- Toast notifications
- Modal de vídeo
- Lightbox de imagens
- Progress ring animado
- Particle effects no background
- Ilustrações SVG customizadas

