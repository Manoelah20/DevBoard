"use client";

import type { KeyboardEvent, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/lib/types";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { ProgressBar } from "./ui/ProgressBar";
import { Button } from "./ui/Button";
import { STATUS_LABELS, STATUS_BADGE_VARIANTS, STATUS_PROGRESS_COLORS } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  const router = useRouter();
  const statusLabel = STATUS_LABELS[project.status];
  const badgeVariant = STATUS_BADGE_VARIANTS[project.status];
  const progressColor = STATUS_PROGRESS_COLORS[project.status];

  const openDetails = () => router.push(`/projects/${project.id}`);

  const handleCardClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    openDetails();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDetails();
    }
  };

  return (
    <Card
      className="p-5 animate-slide-up hover:shadow-lg transition-shadow cursor-pointer focus-within:ring-2 focus-within:ring-accent/30"
      onClick={handleCardClick}
      role="link"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`Abrir detalhes do projeto ${project.name}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="font-semibold truncate">{project.name}</h3>
        <Badge variant={badgeVariant}>{statusLabel}</Badge>
      </div>

      <p className="text-sm leading-6 text-fg-muted line-clamp-3 min-h-[4.5rem]">{project.description}</p>

      <ProgressBar value={project.progress} color={progressColor} showLabel className="mt-5" />

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(project);
          }}
        >
          Editar
        </Button>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-bg-hover"
            onClick={(event) => event.stopPropagation()}
          >
            Abrir projeto ↗
          </a>
        )}
        <Button
          variant="danger"
          size="sm"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(project.id);
          }}
        >
          Excluir
        </Button>
      </div>
    </Card>
  );
}
