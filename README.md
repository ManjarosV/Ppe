# Plataforma de Estudos Web - UFG

Uma plataforma web interativa para preparação do exame de entrada da Universidade Federal de Goiás (UFG).

## 📋 Características

- **Dashboard de Cronograma**: Acompanhamento de progresso em 3 fases (Fundamentos, Front-end, Back-end)
- **9 Disciplinas**: Matemática, Física, Química, Biologia, Redação, Geohistória de Goiás, e mais
- **47 Tarefas**: Estruturadas por fase e disciplina
- **Sistema de Questionários**: 30+ questões com explicações detalhadas
- **Questões da UFG**: Questões reais de provas anteriores da Universidade Federal de Goiás
- **Rastreamento de Progresso**: Persistência local via localStorage
- **Design Minimalista Produtivo**: Interface limpa com paleta verde/azul/laranja

## 🚀 Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Tailwind CSS 4
- **Roteamento**: Wouter (client-side routing)
- **UI Components**: shadcn/ui
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 📦 Instalação

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm run dev

# Build para produção
pnpm run build
```

## 📚 Estrutura do Projeto

```
client/
  public/           # Arquivos estáticos (favicon, robots.txt)
  src/
    pages/          # Componentes de página (Home, Quizzes)
    components/     # Componentes reutilizáveis
    contexts/       # React contexts
    hooks/          # Custom hooks
    lib/            # Utilitários (quizData.ts)
    App.tsx         # Roteamento principal
    main.tsx        # Entry point
    index.css       # Estilos globais
server/             # Placeholder para compatibilidade
shared/             # Constantes compartilhadas
```

## 🎯 Funcionalidades

### Dashboard (Cronograma)
- Visualização de 3 fases de estudo
- 9 disciplinas com progresso individual
- 47 tarefas com status de conclusão
- Links para playlists do YouTube

### Questionários
- 6 disciplinas com questionários específicos
- Múltipla escolha com explicações
- Sistema de pontuação
- Histórico de tentativas
- Rastreamento de tópicos

## 🔄 Fluxo de Estudo

1. **Fase 1** (Mar-Mai): Kernel de Exatas (Matemática, Física, Redação)
2. **Fase 2** (Jun-Jul): Regionalismos (Química, Geohistória, Biologia)
3. **Fase 3** (Ago-Set): Refino e Simulados

## 💾 Persistência de Dados

O progresso é salvo automaticamente no localStorage do navegador. Nenhum servidor backend é necessário.

## 🎨 Design

- **Paleta de Cores**: Verde (#10b981), Azul (#3b82f6), Laranja (#f97316)
- **Tipografia**: Roboto (Google Fonts)
- **Tema**: Claro com modo produtivo minimalista

## 📝 Questões

As questões são baseadas em:
- Tópicos das playlists do cronograma
- Questões reais da UFG (provas anteriores)
- Cada questão inclui explicação detalhada

## 🔗 Links Úteis

- [Repositório GitHub](https://github.com/ManjarosV/Ppe)
- [Plataforma Ao Vivo](https://estudosweb-yccybjkx.manus.space)

## 📄 Licença

Projeto pessoal para preparação de exame de entrada.

---

**Desenvolvido com ❤️ para preparação da UFG**
