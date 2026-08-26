# DevBoard

Dashboard para organização e acompanhamento de projetos de desenvolvimento. Construído com Next.js 16, React 19, TypeScript e Tailwind CSS v4.

## Funcionalidades

- **Gerenciamento de projetos**: Crie, edite, exclua e visualize projetos
- **Status e progresso**: Acompanhe status (Planejado, Em andamento, Concluído, Pausado) e progresso (0-100%)
- **Drag-and-drop**: Reordene projetos arrastando e soltando
- **Filtros e busca**: Filtre por status e busque por nome/descrição
- **Ordenação**: Ordene por data de criação, atualização, progresso ou nome
- **Tema escuro/claro**: Alternância de tema com persistência no localStorage
- **Persistência local**: Dados salvos no localStorage do navegador
- **URL externa**: Adicione link para o projeto hospedado
- **Design responsivo**: Funciona em desktop e mobile

## Tecnologias

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Tailwind CSS v4
- **Drag-and-drop**: @dnd-kit/core, @dnd-kit/sortable
- **Fontes**: Geist (Sans & Mono) via next/font
- **Linting**: ESLint 9 com configuração Next.js

## Como rodar

### Pré-requisitos

- Node.js 18+
- npm, yarn, pnpm ou bun

### Instalação

```bash
# Clonar o repositório
git clone <url-do-repositorio>
cd devboard

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### Build de produção

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Estrutura do projeto

```
devboard/
├── app/
│   ├── globals.css          # Estilos globais + variáveis CSS (tema)
│   ├── layout.tsx           # Layout raiz + ThemeProvider
│   ├── page.tsx             # Dashboard principal (lista de projetos)
│   └── projects/
│       └── [id]/
│           └── page.tsx     # Página de detalhes do projeto
├── components/
│   ├── ui/                  # Componentes base (Button, Input, Modal, etc.)
│   ├── ProjectCard.tsx      # Card de projeto na grid
│   ├── ProjectForm.tsx      # Modal de criação/edição
│   ├── SortableProjectGrid.tsx # Grid com drag-and-drop
│   └── ThemeToggle.tsx      # Botão de alternar tema
├── lib/
│   ├── ThemeContext.tsx     # Contexto de tema (dark/light)
│   ├── types.ts             # Tipos TypeScript
│   └── useProjects.ts       # Hook para gerenciar projetos (localStorage)
└── public/                  # Assets estáticos
```

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Build de produção otimizado |
| `npm run start` | Inicia servidor de produção |
| `npm run lint` | Executa ESLint |

## Deploy

O deploy mais simples é na **Vercel**:

1. Conecte o repositório na Vercel
2. O build é detectado automaticamente
3. Deploy realizado a cada push na branch principal

Outras opções: Netlify, Railway, Docker, VPS com Node.js.

## Licença

MIT