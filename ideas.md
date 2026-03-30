# Ideias de Design para Plataforma de Estudos Web

## Contexto
Uma plataforma de estudos pessoal para acompanhar um cronograma de 6 meses (Março - Setembro) focado em preparação para Engenharia (UFG/UEG/IFG). O usuário é um estudante que valoriza organização, clareza visual e acesso rápido aos recursos de aprendizado.

---

## Resposta 1: Design Minimalista Produtivo (Probabilidade: 0.08)

**Design Movement:** Bauhaus Moderno + Produtividade Nórdica

**Core Principles:**
1. **Clareza Hierárquica:** Informação organizada em camadas claras (Fase → Disciplina → Tarefa).
2. **Espaço Negativo Estratégico:** Muito ar entre elementos para reduzir fadiga cognitiva.
3. **Tipografia Funcional:** Fonte sans-serif pesada para títulos, leve para corpo.
4. **Paleta Monocromática com Acentos:** Cinza neutro com verde/azul para ações.

**Color Philosophy:**
- Fundo: Branco puro (`#FFFFFF`) com leve cinza (`#F8F9FA`) para seções.
- Texto: Cinza escuro (`#1A1A1A`) para máxima legibilidade.
- Acentos: Verde produtivo (`#10B981`) para "concluído", Azul (`#3B82F6`) para "em progresso", Laranja (`#F97316`) para "urgente".
- Filosofia: Reduz distrações, foca no conteúdo, transmite confiança e profissionalismo.

**Layout Paradigm:**
- **Sidebar Esquerda Fixa:** Navegação vertical com fases (Fase 1, Fase 2, Fase 3) como abas.
- **Conteúdo Principal Fluido:** Grid de cards para disciplinas, cada card mostra progresso em barras horizontais.
- **Timeline Horizontal Inferior:** Mostra visualmente o calendário de Março a Setembro com marcos de fases.

**Signature Elements:**
1. **Cartões de Progresso:** Cada disciplina é um card com barra de progresso visual (ex: 5/12 tarefas concluídas).
2. **Badges de Status:** Pequenos ícones circulares (✓, ⏳, 🔗) para indicar status de cada tarefa.
3. **Conexões Visuais:** Linhas sutis conectando fases ao timeline, criando sensação de fluxo.

**Interaction Philosophy:**
- Clique em um card de disciplina → expande mostrando todas as tarefas em lista.
- Checkbox inline para marcar tarefas concluídas (com animação de check).
- Hover em links de playlist → tooltip com duração estimada da playlist.
- Transições suaves (200ms) entre estados.

**Animation:**
- **Entrada:** Cards deslizam de baixo para cima ao carregar (staggered delay).
- **Progresso:** Barra de progresso anima suavemente quando marcada (ease-out).
- **Feedback:** Checkbox tem pulse suave ao ser clicado.
- **Hover:** Card levanta levemente (box-shadow aumenta) ao passar mouse.

**Typography System:**
- **Display (Títulos Principais):** `Roboto Bold` 32px, line-height 1.2, tracking -0.02em.
- **Heading (Fases/Disciplinas):** `Roboto SemiBold` 18px, line-height 1.4.
- **Body (Tarefas):** `Roboto Regular` 14px, line-height 1.6.
- **Small (Metadados):** `Roboto Regular` 12px, color `#666666`.

---

## Resposta 2: Design Educacional Vibrante (Probabilidade: 0.07)

**Design Movement:** Flat Design Educacional + Gamificação Sutil

**Core Principles:**
1. **Cores Vibrantes por Disciplina:** Cada matéria tem cor única (Matemática = Roxo, Física = Azul, etc.).
2. **Ícones Temáticos:** Ícones específicos para cada disciplina (∑ para Matemática, ⚛️ para Física).
3. **Progresso Visível:** Barra de progresso geral em destaque, com micro-celebrações ao atingir marcos.
4. **Acessibilidade Cromática:** Cores escolhidas para daltonismo (não apenas vermelho/verde).

**Color Philosophy:**
- Matemática: Roxo (`#8B5CF6`)
- Física: Azul Elétrico (`#0EA5E9`)
- Química: Verde Neon (`#10B981`)
- Biologia: Rosa Coral (`#EC4899`)
- Redação: Amarelo Ouro (`#F59E0B`)
- Geohistória: Marrom Terra (`#92400E`)
- Fundo: Branco com degradado sutil (`#FAFBFC` → `#F3F4F6`).
- Filosofia: Cores alegres mas profissionais, transmitem energia de aprendizado.

**Layout Paradigm:**
- **Grid 2x3 de Disciplinas:** Cada disciplina ocupa um card grande com ícone temático.
- **Seção de Timeline Acima:** Mostra visualmente em qual fase você está (com indicador de data).
- **Rodapé com Estatísticas:** Total de tarefas concluídas, tempo estimado restante, etc.

**Signature Elements:**
1. **Cards Coloridos com Ícones:** Cada disciplina tem cor + ícone único + contador de progresso.
2. **Confete Sutil:** Animação de confete ao completar uma fase inteira.
3. **Badges de Conquista:** "🎯 Completou Matemática Básica" aparece como notificação.

**Interaction Philosophy:**
- Clique em disciplina → modal com todas as tarefas e links.
- Marcar tarefa → animação de check com som sutil (opcional).
- Compartilhar progresso → gera badge visual para copiar/compartilhar.

**Animation:**
- **Entrada:** Cards aparecem com bounce suave (cubic-bezier).
- **Progresso:** Barra anima com efeito de "preenchimento" (fill animation).
- **Confete:** Partículas caem ao completar fase (apenas 1-2 segundos).
- **Hover:** Card tem sombra colorida que corresponde à cor da disciplina.

**Typography System:**
- **Display:** `Poppins Bold` 36px, line-height 1.1.
- **Heading:** `Poppins SemiBold` 20px, line-height 1.3.
- **Body:** `Inter Regular` 15px, line-height 1.6.
- **Small:** `Inter Regular` 13px, color `#666666`.

---

## Resposta 3: Design Acadêmico Elegante (Probabilidade: 0.06)

**Design Movement:** Academia Clássica + Modernismo Sutil

**Core Principles:**
1. **Tipografia Serif Sofisticada:** Combina serifs clássicas com sans-serif moderno.
2. **Espaçamento Generoso:** Muito padding/margin para sensação de luxo intelectual.
3. **Bordas Sutis:** Linhas finas separando seções, não cards pesados.
4. **Paleta Terrosa:** Cores que remetem a bibliotecas e conhecimento.

**Color Philosophy:**
- Primário: Azul Marinho (`#0F172A`) para texto e headers.
- Secundário: Bege Quente (`#F5F3F0`) para fundo.
- Acentos: Ouro Antigo (`#D4AF37`) para destaques e links.
- Neutros: Cinza Ardósia (`#64748B`) para metadados.
- Filosofia: Transmite seriedade, inteligência, tradição com toque moderno.

**Layout Paradigm:**
- **Coluna Central Larga:** Conteúdo principal em coluna única, larga (max-width 900px).
- **Sidebar Direita Opcional:** Mostra próximas tarefas e datas importantes.
- **Header Elegante:** Logo + título + data de atualização.

**Signature Elements:**
1. **Linhas Horizontais Decorativas:** Separam seções com elegância.
2. **Números Grandes:** Estatísticas em tipografia grande (ex: "47/156 tarefas").
3. **Citações Motivacionais:** Rodapé com frase inspiradora relacionada a estudos.

**Interaction Philosophy:**
- Transições lentas e suaves (300-400ms) para sensação de sofisticação.
- Hover em links → underline com animação de desenho.
- Expandir seção → conteúdo desce suavemente.

**Animation:**
- **Entrada:** Fade-in suave (sem movimento brusco).
- **Progresso:** Barra anima com easing suave (ease-in-out).
- **Hover:** Link fica com cor ouro e underline aparece.

**Typography System:**
- **Display:** `Playfair Display Bold` 40px, line-height 1.1.
- **Heading:** `Playfair Display SemiBold` 24px, line-height 1.3.
- **Body:** `Lato Regular` 16px, line-height 1.7.
- **Small:** `Lato Regular` 13px, color `#64748B`.

---

## Decisão Final: Design Minimalista Produtivo

Escolho a **Resposta 1: Design Minimalista Produtivo** como a abordagem principal para esta plataforma.

**Justificativa:**
1. O usuário é um estudante focado em produtividade (cronograma apertado até 20/09).
2. A clareza hierárquica (Fase → Disciplina → Tarefa) é crítica para navegação rápida.
3. Paleta monocromática com acentos reduz fadiga cognitiva durante longas sessões de estudo.
4. Sidebar + Grid + Timeline cria estrutura visual intuitiva.
5. Animações sutis (sem confete/gamificação excessiva) mantêm foco no conteúdo.

**Estilo Visual Definido:**
- **Tipografia:** Roboto (sans-serif funcional e moderna).
- **Cores:** Branco/Cinza Neutro + Verde (`#10B981`), Azul (`#3B82F6`), Laranja (`#F97316`).
- **Espaçamento:** Generoso, com muito ar entre elementos.
- **Componentes:** Cards simples, barras de progresso claras, checkboxes inline.
- **Animações:** Suaves, 200-300ms, sem excesso.

Este design transmite profissionalismo, clareza e eficiência—exatamente o que um estudante em sprint de preparação precisa.
