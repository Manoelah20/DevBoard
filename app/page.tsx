"use client";

import { useState, useMemo } from "react";
import { useProjects } from "@/lib/useProjects";
import { ProjectCard } from "@/components/ProjectCard";
import { SortableProjectGrid } from "@/components/SortableProjectGrid";
import { ProjectForm } from "@/components/ProjectForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export const dynamic = "force-dynamic";

type SortOption = "createdAt" | "updatedAt" | "progress" | "name";
type SortDirection = "asc" | "desc";

const STATUS_OPTIONS = [
  { value: "planejado", label: "Planejado" },
  { value: "em-andamento", label: "Em andamento" },
  { value: "concluido", label: "Concluído" },
  { value: "pausado", label: "Pausado" },
];

export default function Home() {
  const { projects, isLoaded, addProject, deleteProject, reorderProjects } = useProjects();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("updatedAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleCreate = (data: Parameters<typeof addProject>[0]) => {
    addProject(data);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este projeto?")) {
      deleteProject(id);
    }
  };

  const openCreateForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter([]);
  };

  const hasActiveFilters = searchQuery || statusFilter.length > 0;

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (statusFilter.length > 0) {
      result = result.filter((p) => statusFilter.includes(p.status));
    }

    result.sort((a, b) => {
      let comparison = 0;
      const aVal = a[sortBy];
      const bVal = b[sortBy];

      if (typeof aVal === "string" && typeof bVal === "string") {
        comparison = aVal.localeCompare(bVal);
      } else if (typeof aVal === "number" && typeof bVal === "number") {
        comparison = aVal - bVal;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [projects, searchQuery, statusFilter, sortBy, sortDirection]);

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-bg text-fg">
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
          <div className="flex h-64 items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-border border-t-accent" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-fg flex flex-col">
      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-8">
        <header className="flex items-center justify-between border-b border-border pb-6 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">DevBoard</h1>
            <p className="mt-1 text-sm text-fg-muted">Organize seus projetos de desenvolvimento</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button onClick={openCreateForm}>+ Novo projeto</Button>
          </div>
        </header>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Meus projetos</h2>
              <p className="mt-1 text-sm text-fg-muted">
                {filteredProjects.length} de {projects.length} projetos
              </p>
            </div>
          </div>

          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Input
              placeholder="Buscar por nome ou descrição..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64"
            />

            <div className="flex flex-wrap items-center gap-3">
              <Select
                label="Status"
                value={statusFilter.join(",")}
                onChange={(e) => {
                  const values = e.target.value ? e.target.value.split(",") : [];
                  setStatusFilter(values);
                }}
                options={STATUS_OPTIONS}
                placeholder="Filtrar por status"
                className="w-48"
              />

              <Select
                label="Ordenar"
                value={`${sortBy},${sortDirection}`}
                onChange={(e) => {
                  const [field, dir] = e.target.value.split(",");
                  setSortBy(field as SortOption);
                  setSortDirection(dir as SortDirection);
                }}
                options={[
                  { value: "createdAt,desc", label: "Criados mais recentes" },
                  { value: "createdAt,asc", label: "Criados mais antigos" },
                  { value: "updatedAt,desc", label: "Atualizados recentemente" },
                  { value: "updatedAt,asc", label: "Atualizados menos recentemente" },
                  { value: "progress,desc", label: "Maior progresso" },
                  { value: "progress,asc", label: "Menor progresso" },
                  { value: "name,asc", label: "Nome (A-Z)" },
                  { value: "name,desc", label: "Nome (Z-A)" },
                ]}
                placeholder="Ordenar por"
                className="w-56"
              />

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              )}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-border bg-bg-elevated p-12 text-center animate-fade-in">
              <p className="text-fg-muted">
                {projects.length === 0
                  ? "Nenhum projeto criado ainda."
                  : "Nenhum projeto encontrado com os filtros atuais."}
              </p>
              {projects.length === 0 && (
                <Button className="mt-4" onClick={openCreateForm}>
                  Criar primeiro projeto
                </Button>
              )}
              {projects.length > 0 && hasActiveFilters && (
                <Button variant="ghost" className="mt-4" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              )}
            </div>
          ) : !hasActiveFilters ? (
            <SortableProjectGrid
              projects={filteredProjects}
              onDelete={handleDelete}
              onReorder={reorderProjects}
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={() => {}}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-border bg-bg-elevated/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-fg-subtle">
            <p>DevBoard — Dashboard para desenvolvedores</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-accent transition-colors">GitHub</a>
              <a href="#" className="hover:text-accent transition-colors">Documentação</a>
              <a href="#" className="hover:text-accent transition-colors">Changelog</a>
            </div>
          </div>
        </div>
      </footer>

      <ProjectForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleCreate}
        initialData={null}
      />
    </div>
  );
}