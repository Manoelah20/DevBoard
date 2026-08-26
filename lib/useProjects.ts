"use client";

import { useState, useEffect, useCallback } from "react";
import type { Project, ProjectStatus } from "./types";

const STORAGE_KEY = "devboard-projects";

const initialProjects: Project[] = [
  {
    id: "1",
    name: "DevBoard",
    description: "Dashboard para organização e acompanhamento de projetos de desenvolvimento.",
    status: "em-andamento",
    progress: 25,
    order: 0,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T14:30:00Z",
  },
  {
    id: "2",
    name: "Portfolio",
    description: "Projeto de portfólio profissional desenvolvido com foco em front-end.",
    status: "concluido",
    progress: 100,
    order: 1,
    createdAt: "2023-11-01T09:00:00Z",
    updatedAt: "2024-01-10T16:00:00Z",
    url: "https://portfolio26-mhtech.vercel.app",
  },
  {
    id: "3",
    name: "Novo projeto",
    description: "Um novo projeto para praticar novas tecnologias e conceitos.",
    status: "planejado",
    progress: 0,
    order: 2,
    createdAt: "2024-02-01T12:00:00Z",
    updatedAt: "2024-02-01T12:00:00Z",
  },
];

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeProjects(projects: Project[]): Project[] {
  return projects.map((project, index) => ({
    ...project,
    progress: Math.max(0, Math.min(100, Number(project.progress) || 0)),
    order: index,
  }));
}

function loadStoredProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const normalized = normalizeProjects(initialProjects);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return normalized;
    }

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error("Invalid project storage");

    return normalizeProjects(parsed as Project[]);
  } catch {
    return normalizeProjects(initialProjects);
  }
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setProjects(loadStoredProjects());
    setIsLoaded(true);
  }, []);

  const commitProjects = useCallback((updater: (current: Project[]) => Project[]) => {
    setProjects((current) => {
      const next = normalizeProjects(updater(current));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // The UI remains usable even if browser storage is unavailable/full.
      }
      return next;
    });
  }, []);

  const addProject = useCallback(
    (project: Omit<Project, "id" | "createdAt" | "updatedAt" | "order">) => {
      const now = new Date().toISOString();
      const newProject: Project = {
        ...project,
        id: generateId(),
        order: projects.length,
        createdAt: now,
        updatedAt: now,
      };

      commitProjects((current) => [...current, newProject]);
      return newProject;
    },
    [commitProjects, projects.length]
  );

  const updateProject = useCallback(
    (id: string, updates: Partial<Omit<Project, "id" | "createdAt">>) => {
      commitProjects((current) =>
        current.map((project) =>
          project.id === id
            ? {
                ...project,
                ...updates,
                progress:
                  updates.progress === undefined
                    ? project.progress
                    : Math.max(0, Math.min(100, Number(updates.progress) || 0)),
                updatedAt: new Date().toISOString(),
              }
            : project
        )
      );
    },
    [commitProjects]
  );

  const deleteProject = useCallback(
    (id: string) => {
      commitProjects((current) => current.filter((project) => project.id !== id));
    },
    [commitProjects]
  );

  const reorderProjects = useCallback(
    (activeId: string, overId: string) => {
      commitProjects((current) => {
        const activeIndex = current.findIndex((project) => project.id === activeId);
        const overIndex = current.findIndex((project) => project.id === overId);
        if (activeIndex === -1 || overIndex === -1 || activeIndex === overIndex) return current;

        const next = [...current];
        const [activeProject] = next.splice(activeIndex, 1);
        next.splice(overIndex, 0, activeProject);
        return next;
      });
    },
    [commitProjects]
  );

  const updateProgress = useCallback(
    (id: string, progress: number) => updateProject(id, { progress }),
    [updateProject]
  );

  const updateStatus = useCallback(
    (id: string, status: ProjectStatus) => updateProject(id, { status }),
    [updateProject]
  );

  return {
    projects,
    isLoaded,
    addProject,
    updateProject,
    deleteProject,
    reorderProjects,
    updateProgress,
    updateStatus,
  };
}
