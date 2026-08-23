export type ProjectStatus = "planejado" | "em-andamento" | "concluido" | "pausado";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  order: number;
  createdAt: string;
  updatedAt: string;
  url?: string;
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  planejado: "Planejado",
  "em-andamento": "Em andamento",
  concluido: "Concluído",
  pausado: "Pausado",
};

export const STATUS_BADGE_VARIANTS: Record<ProjectStatus, "default" | "success" | "info" | "warning" | "danger"> = {
  planejado: "warning",
  "em-andamento": "info",
  concluido: "success",
  pausado: "default",
};

export const STATUS_PROGRESS_COLORS: Record<ProjectStatus, "default" | "success" | "info" | "warning" | "danger"> = {
  planejado: "warning",
  "em-andamento": "info",
  concluido: "success",
  pausado: "default",
};