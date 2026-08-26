"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProjects } from "@/lib/useProjects";
import { ProjectForm } from "@/components/ProjectForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Card, CardContent } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { STATUS_LABELS, STATUS_BADGE_VARIANTS, STATUS_PROGRESS_COLORS } from "@/lib/types";

export const dynamic = "force-dynamic";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { projects, isLoaded, updateProject, deleteProject } = useProjects();
  const [isEditing, setIsEditing] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const projectId = params.id;
  const project = useMemo(() => projects.find((item) => item.id === projectId), [projects, projectId]);

  useEffect(() => {
    if (isLoaded && !project) router.replace("/");
  }, [isLoaded, project, router]);

  if (!isLoaded || !project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-bg text-fg">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" aria-label="Carregando" />
      </main>
    );
  }

  const handleUpdate = (data: Parameters<typeof updateProject>[1]) => {
    updateProject(project.id, data);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteProject(project.id);
    setDeleteConfirm(false);
    router.replace("/");
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      <main className="mx-auto max-w-4xl px-6 py-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.push("/")}>← Voltar aos projetos</Button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-bg-hover">
                Abrir projeto ↗
              </a>
            )}
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>Editar</Button>
            <Button variant="danger" size="sm" onClick={() => setDeleteConfirm(true)}>Excluir</Button>
          </div>
        </header>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h1 className="break-words text-3xl font-bold tracking-tight">{project.name}</h1>
                <p className="mt-2 whitespace-pre-wrap text-fg-muted">{project.description || "Sem descrição."}</p>
              </div>
              <Badge variant={STATUS_BADGE_VARIANTS[project.status]} className="shrink-0 px-3 py-1 text-sm">
                {STATUS_LABELS[project.status]}
              </Badge>
            </div>

            <ProgressBar value={project.progress} color={STATUS_PROGRESS_COLORS[project.status]} showLabel className="mb-6" />

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div><span className="text-fg-subtle">Criado em</span><p className="font-medium">{new Date(project.createdAt).toLocaleDateString("pt-BR")}</p></div>
              <div><span className="text-fg-subtle">Atualizado em</span><p className="font-medium">{new Date(project.updatedAt).toLocaleDateString("pt-BR")}</p></div>
            </div>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-lg font-semibold">Ações rápidas</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant={project.status === "concluido" ? "secondary" : "outline"} onClick={() => updateProject(project.id, { status: "concluido", progress: 100 })}>Marcar como concluído</Button>
                <Button variant={project.status === "em-andamento" ? "secondary" : "outline"} onClick={() => updateProject(project.id, { status: "em-andamento" })}>Mover para em andamento</Button>
                <Button variant={project.status === "pausado" ? "secondary" : "outline"} onClick={() => updateProject(project.id, { status: "pausado" })}>Pausar</Button>
                <Button variant={project.status === "planejado" ? "secondary" : "outline"} onClick={() => updateProject(project.id, { status: "planejado", progress: 0 })}>Voltar para planejado</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <ProjectForm isOpen={isEditing} onClose={() => setIsEditing(false)} onSubmit={handleUpdate} initialData={project} />
      <ConfirmDialog
        isOpen={deleteConfirm}
        onClose={() => setDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Excluir projeto"
        description={`Tem certeza que deseja excluir “${project.name}”? Esta ação não pode ser desfeita.`}
        confirmLabel="Excluir projeto"
      />
    </div>
  );
}
