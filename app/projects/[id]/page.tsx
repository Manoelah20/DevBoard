"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProjects } from "@/lib/useProjects";
import { ProjectForm } from "@/components/ProjectForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Card, CardContent } from "@/components/ui/Card";
import { STATUS_LABELS, STATUS_BADGE_VARIANTS, STATUS_PROGRESS_COLORS } from "@/lib/types";

export const dynamic = "force-dynamic";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { projects, updateProject, deleteProject } = useProjects();
  const [isEditing, setIsEditing] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const projectId = params.id as string;
  const project = projects.find((p) => p.id === projectId);

  useEffect(() => {
    if (projectId && !project) {
      router.push("/");
    }
  }, [projectId, project, router]);

  if (!project) {
    return (
      <main className="min-h-screen bg-bg text-fg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-border border-t-accent" />
      </main>
    );
  }

  const badgeVariant = STATUS_BADGE_VARIANTS[project.status];
  const progressColor = STATUS_PROGRESS_COLORS[project.status];
  const statusLabel = STATUS_LABELS[project.status];

  const handleUpdate = (data: Parameters<typeof updateProject>[1]) => {
    updateProject(project.id, data);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteProject(project.id);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-bg text-fg">
      <main className="mx-auto max-w-4xl px-6 py-8">
        <header className="mb-8 flex items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            ← Voltar
          </Button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
              Editar
            </Button>
            <Button variant="danger" size="sm" onClick={() => setDeleteConfirm(true)}>
              Excluir
            </Button>
          </div>
        </header>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
                <p className="mt-2 text-fg-muted">{project.description}</p>
              </div>
              <Badge variant={badgeVariant} className="text-sm px-3 py-1 shrink-0">
                {statusLabel}
              </Badge>
            </div>

            <ProgressBar
              value={project.progress}
              color={progressColor}
              showLabel
              className="mb-6"
            />

            <div className="grid gap-4 md:grid-cols-2 text-sm">
              <div>
                <span className="text-fg-subtle">Criado em</span>
                <p className="font-medium">{new Date(project.createdAt).toLocaleDateString("pt-BR")}</p>
              </div>
              <div>
                <span className="text-fg-subtle">Atualizado em</span>
                <p className="font-medium">{new Date(project.updatedAt).toLocaleDateString("pt-BR")}</p>
              </div>
            </div>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-lg font-semibold">Ações rápidas</h2>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={project.status === "concluido" ? "secondary" : "outline"}
                  onClick={() => updateProject(project.id, { status: "concluido", progress: 100 })}
                >
                  Marcar como concluído
                </Button>
                <Button
                  variant={project.status === "em-andamento" ? "secondary" : "outline"}
                  onClick={() => updateProject(project.id, { status: "em-andamento" })}
                >
                  Mover para em andamento
                </Button>
                <Button
                  variant={project.status === "pausado" ? "secondary" : "outline"}
                  onClick={() => updateProject(project.id, { status: "pausado" })}
                >
                  Pausar
                </Button>
                <Button
                  variant={project.status === "planejado" ? "secondary" : "outline"}
                  onClick={() => updateProject(project.id, { status: "planejado", progress: 0 })}
                >
                  Voltar para planejado
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <ProjectForm
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        onSubmit={handleUpdate}
        initialData={project}
      />

      {deleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setDeleteConfirm(false)}
          role="dialog"
          aria-modal="true"
        >
          <Card className="w-full max-w-md p-6 animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <h2 className="mb-2 text-lg font-semibold">Excluir projeto</h2>
            <p className="mb-6 text-fg-muted">
              Tem certeza que deseja excluir <strong>&ldquo;{project.name}&rdquo;</strong>? Esta ação não pode ser
              desfeita.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDeleteConfirm(false)}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Excluir
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}