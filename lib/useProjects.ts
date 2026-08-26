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
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function loadStoredProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProjects));
    return initialProjects;
  } catch {
    return initialProjects;
  }
}

function getNextOrder(projects: Project[]): number {
  return projects.length > 0 ? Math.max(...projects.map((p) => p.order)) + 1 : 0;
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    setProjects(loadStoredProjects());
    setIsLoaded(true);
  }, []);

  const saveProjects = useCallback((newProjects: Project[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProjects));
    setProjects(newProjects);
  }, []);

  const addProject = useCallback(
    (project: Omit<Project, "id" | "createdAt" | "updatedAt" | "order">) => {
      const now = new Date().toISOString();
      const newProject: Project = {
        ...project,
        id: generateId(),
        order: getNextOrder(projects),
        createdAt: now,
        updatedAt: now,
      };
      saveProjects([...projects, newProject]);
      return newProject;
    },
    [projects, saveProjects]
  );

  const updateProject = useCallback(
    (id: string, updates: Partial<Omit<Project, "id" | "createdAt">>) => {
      saveProjects(
        projects.map((p) =>
          p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
        )
      );
    },
    [projects, saveProjects]
  );

  const deleteProject = useCallback(
    (id: string) => {
      saveProjects(projects.filter((p) => p.id !== id));
    },
    [projects, saveProjects]
  );

  const reorderProjects = useCallback(
    (activeId: string, overId: string) => {
      const activeIndex = projects.findIndex((p) => p.id === activeId);
      const overIndex = projects.findIndex((p) => p.id === overId);

      if (activeIndex === -1 || overIndex === -1) return;

      const newProjects = [...projects];
      const [activeProject] = newProjects.splice(activeIndex, 1);
      newProjects.splice(overIndex, 0, activeProject);

      const reordered = newProjects.map((p, index) => ({ ...p, order: index }));
      saveProjects(reordered);
    },
    [projects, saveProjects]
  );

  const updateProgress = useCallback(
    (id: string, progress: number) => {
      updateProject(id, { progress: Math.max(0, Math.min(100, progress)) });
    },
    [updateProject]
  );

  const updateStatus = useCallback(
    (id: string, status: ProjectStatus) => {
      updateProject(id, { status });
    },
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