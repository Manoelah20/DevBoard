# DevBoard

Dashboard pessoal para organização e acompanhamento de projetos de desenvolvimento. Construído com Next.js 16, React 19, TypeScript e Tailwind CSS v4.

## Funcionalidades

- Criar, editar, visualizar e excluir projetos
- Página dedicada para cada projeto
- Status: Planejado, Em andamento, Concluído e Pausado
- Progresso de 0 a 100%
- Busca por nome e descrição
- Filtro por status
- Ordenação por ordem personalizada, criação, atualização, progresso ou nome
- Drag-and-drop disponível exclusivamente na ordem personalizada
- Tema claro/escuro com persistência local
- Persistência dos projetos no `localStorage`
- URL externa opcional para o projeto publicado
- Dashboard com indicadores de total, andamento, concluídos e progresso médio
- Layout responsivo e componentes reutilizáveis
- Validação de formulário e confirmações de ações destrutivas

## Tecnologias

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- `@dnd-kit` para drag-and-drop
- Geist via `next/font`
- ESLint 9

## Rodando localmente

Pré-requisitos: Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Validação de produção

```bash
npm run lint
npm run build
npm start
```

## Arquitetura

```text
app/
├── globals.css
├── layout.tsx
├── page.tsx
└── projects/[id]/page.tsx

components/
├── ui/
├── ProjectCard.tsx
├── ProjectForm.tsx
├── SortableProjectGrid.tsx
└── ThemeToggle.tsx

lib/
├── ThemeContext.tsx
├── types.ts
└── useProjects.ts
```

## Persistência

O MVP usa `localStorage`, portanto os dados são específicos do navegador/dispositivo. Para uma versão multiusuário, a próxima evolução natural é adicionar autenticação e um banco de dados.

## Deploy

O projeto é compatível com Vercel e outros ambientes que suportem Next.js 16.
