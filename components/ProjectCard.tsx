"use client";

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
  const statusLabel = STATUS_LABELS[project.status];
  const badgeVariant = STATUS_BADGE_VARIANTS[project.status];
  const progressColor = STATUS_PROGRESS_COLORS[project.status];
  const hasExternalUrl = !!project.url;

  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasExternalUrl && project.url) {
      window.open(project.url, "_blank", "noopener,noreferrer");
    } else {
      onEdit(project);
    }
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (hasExternalUrl) {
      e.preventDefault();
      if (project.url) {
        window.open(project.url, "_blank", "noopener,noreferrer");
      }
    }
  };

  return (
    <div className="block" onClick={handleCardClick}>
      <Card className="p-5 animate-slide-up hover:shadow-lg transition-shadow cursor-pointer">
        <div className="mb-4 flex items-start justify-between">
          <h3 className="font-semibold">{project.name}</h3>
          <Badge variant={badgeVariant}>{statusLabel}</Badge>
        </div>

        <p className="text-sm leading-6 text-fg-muted">{project.description}</p>

        <ProgressBar
          value={project.progress}
          color={progressColor}
          showLabel
          className="mt-5"
        />

        <div className="mt-4 flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEditClick}
          >
            {hasExternalUrl ? "Ver projeto" : "Editar"}
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(project.id);
            }}
          >
            Excluir
          </Button>
        </div>
      </Card>
    </div>
  );
}