"use client";

import { useMemo, useState } from "react";
import { useProjects } from "@/lib/useProjects";
import type { Project, ProjectStatus } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";
import { SortableProjectGrid } from "@/components/SortableProjectGrid";
import { ProjectForm } from "@/components/ProjectForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

export const dynamic = "force-dynamic";

type SortOption = "order" | "createdAt" | "updatedAt" | "progress" | "name";
type SortDirection = "asc" | "desc";

const STATUS_OPTIONS = [
  { value: "", label: "Todos os status" },
  { value: "planejado", label: "Planejado" },
  { value: "em-andamento", label: "Em andamento" },
  { value: "concluido", label: "Concluído" },
  { value: "pausado", label: "Pausado" },
];

const SORT_OPTIONS = [
  { value: "order,asc", label: "Ordem personalizada" },
  { value: "createdAt,desc", label: "Criados mais recentes" },
  { value: "createdAt,asc", label: "Criados mais antigos" },
  { value: "updatedAt,desc", label: "Atualizados recentemente" },
  { value: "updatedAt,asc", label: "Atualizados menos recentemente" },
  { value: "progress,desc", label: "Maior progresso" },
  { value: "progress,asc", label: "Menor progresso" },
  { value: "name,asc", label: "Nome (A-Z)" },
  { value: "name,desc", label: "Nome (Z-A)" },
];

export default function Home() {
  const { projects, isLoaded, addProject, updateProject, deleteProject, reorderProjects } = useProjects();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "">("");
  const [sortBy, setSortBy] = useState<SortOption>("order");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const openCreateForm = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const openEditForm = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const handleSubmit = (data: Omit<Project, "id" | "createdAt" | "updatedAt" | "order">) => {
    if (editingProject) updateProject(editingProject.id, data);
    else addProject(data);
  };

  const handleDelete = () => {
    if (!deletingProject) return;
    deleteProject(deletingProject.id);
    setDeletingProject(null);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("");
  };

  const hasActiveFilters = Boolean(searchQuery.trim() || statusFilter);
  const isManualOrder = sortBy === "order" && sortDirection === "asc";

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase("pt-BR");
    const result = projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.name.toLocaleLowerCase("pt-BR").includes(query) ||
        project.description.toLocaleLowerCase("pt-BR").includes(query);
      const matchesStatus = !statusFilter || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return result.sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      let comparison = 0;
      if (typeof aValue === "string" && typeof bValue === "string") comparison = aValue.localeCompare(bValue, "pt-BR");
      else if (typeof aValue === "number" && typeof bValue === "number") comparison = aValue - bValue;
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [projects, searchQuery, statusFilter, sortBy, sortDirection]);

  const stats = useMemo(() => {
    const total = projects.length;
    const completed = projects.filter((project) => project.status === "concluido").length;
    const active = projects.filter((project) => project.status === "em-andamento").length;
    const average = total ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / total) : 0;
    return { total, completed, active, average };
  }, [projects]);

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-bg text-fg">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" aria-label="Carregando" />
        </div>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        <header className="mb-8 flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">DevBoard</h1>
            <p className="mt-1 text-sm text-fg-muted">Organize e acompanhe seus projetos de desenvolvimento.</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button onClick={openCreateForm}>+ Novo projeto</Button>
          </div>
        </header>

        <section aria-label="Resumo dos projetos" className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Projetos", stats.total],
            ["Em andamento", stats.active],
            ["Concluídos", stats.completed],
            ["Progresso médio", `${stats.average}%`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-bg-elevated p-4">
              <p className="text-sm text-fg-muted">{label}</p>
              <p className="mt-1 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Meus projetos</h2>
            <p className="mt-1 text-sm text-fg-muted">{filteredProjects.length} de {projects.length} projetos</p>
          </div>

          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <Input
              aria-label="Buscar projetos"
              placeholder="Buscar por nome ou descrição..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full lg:max-w-sm"
            />
            <div className="flex flex-wrap items-end gap-3">
              <Select
                label="Status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as ProjectStatus | "")}
                options={STATUS_OPTIONS}
                className="w-48"
              />
              <Select
                label="Ordenar"
                value={`${sortBy},${sortDirection}`}
                onChange={(event) => {
                  const [field, direction] = event.target.value.split(",") as [SortOption, SortDirection];
                  setSortBy(field);
                  setSortDirection(direction);
                }}
                options={SORT_OPTIONS}
                className="w-56"
              />
              {hasActiveFilters && <Button variant="ghost" size="sm" onClick={clearFilters}>Limpar filtros</Button>}
            </div>
          </div>

          {!isManualOrder && !hasActiveFilters && (
            <p className="mb-4 rounded-lg border border-border bg-bg-elevated px-4 py-3 text-sm text-fg-muted">
              A ordenação automática está ativa. Selecione <strong className="text-fg">Ordem personalizada</strong> para reorganizar os cards por arrastar e soltar.
            </p>
          )}

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-border bg-bg-elevated p-12 text-center animate-fade-in">
              <p className="text-fg-muted">{projects.length === 0 ? "Nenhum projeto criado ainda." : "Nenhum projeto encontrado com os filtros atuais."}</p>
              {projects.length === 0 ? (
                <Button className="mt-4" onClick={openCreateForm}>Criar primeiro projeto</Button>
              ) : hasActiveFilters ? (
                <Button variant="ghost" className="mt-4" onClick={clearFilters}>Limpar filtros</Button>
              ) : null}
            </div>
          ) : isManualOrder && !hasActiveFilters ? (
            <SortableProjectGrid
              projects={filteredProjects}
              onEdit={openEditForm}
              onDelete={(id) => setDeletingProject(projects.find((item) => item.id === id) ?? null)}
              onReorder={reorderProjects}
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onEdit={openEditForm} onDelete={(id) => setDeletingProject(projects.find((item) => item.id === id) ?? null)} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-border bg-bg-elevated/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-sm text-fg-subtle sm:flex-row">
          <p>DevBoard — Dashboard para desenvolvedores</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Manoelah20/DevBoard" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">GitHub</a>
            <a href="https://github.com/Manoelah20/DevBoard#readme" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">Documentação</a>
            <a href="https://github.com/Manoelah20/DevBoard/commits/main" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">Changelog</a>
          </div>
        </div>
      </footer>

      <ProjectForm isOpen={isFormOpen} onClose={closeForm} onSubmit={handleSubmit} initialData={editingProject} />
      <ConfirmDialog
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleDelete}
        title="Excluir projeto"
        description={deletingProject ? `Tem certeza que deseja excluir “${deletingProject.name}”? Esta ação não pode ser desfeita.` : ""}
        confirmLabel="Excluir projeto"
      />
    </div>
  );
}
