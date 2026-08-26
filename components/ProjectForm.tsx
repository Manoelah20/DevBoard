"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Project, ProjectStatus } from "@/lib/types";
import { Input } from "./ui/Input";
import { Textarea } from "./ui/Textarea";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";
import { Modal, ModalFooter } from "./ui/Modal";

interface ProjectFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Project, "id" | "createdAt" | "updatedAt" | "order">) => void;
  initialData: Partial<Project> | null;
  isLoading?: boolean;
}

const STATUS_OPTIONS: { value: ProjectStatus; label: string }[] = [
  { value: "planejado", label: "Planejado" },
  { value: "em-andamento", label: "Em andamento" },
  { value: "concluido", label: "Concluído" },
  { value: "pausado", label: "Pausado" },
];

type FormData = {
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  url: string;
};

function getInitialFormData(initialData: Partial<Project> | null): FormData {
  return {
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    status: initialData?.status ?? "planejado",
    progress: initialData?.progress ?? 0,
    url: initialData?.url ?? "",
  };
}

export function ProjectForm({ isOpen, onClose, onSubmit, initialData, isLoading = false }: ProjectFormProps) {
  const [formData, setFormData] = useState<FormData>(() => getInitialFormData(initialData));
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  useEffect(() => {
    if (isOpen) {
      setFormData(getInitialFormData(initialData));
      setErrors({});
    }
  }, [initialData, isOpen]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    const name = formData.name.trim();
    const url = formData.url.trim();

    if (!name) nextErrors.name = "Nome é obrigatório";
    else if (name.length > 100) nextErrors.name = "Nome deve ter no máximo 100 caracteres";

    if (formData.description.length > 500) {
      nextErrors.description = "Descrição deve ter no máximo 500 caracteres";
    }

    if (formData.progress < 0 || formData.progress > 100) {
      nextErrors.progress = "Progresso deve ser entre 0 e 100";
    }

    if (url.length > 200) nextErrors.url = "URL deve ter no máximo 200 caracteres";
    else if (url && !/^https?:\/\/[^\s]+$/i.test(url)) {
      nextErrors.url = "URL deve começar com http:// ou https://";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: formData.name.trim(),
      description: formData.description.trim(),
      status: formData.status,
      progress: Math.max(0, Math.min(100, formData.progress)),
      url: formData.url.trim() || undefined,
    });
    onClose();
  };

  const handleChange = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? "Editar projeto" : "Novo projeto"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Nome do projeto"
          value={formData.name}
          onChange={(event) => handleChange("name", event.target.value)}
          error={errors.name}
          placeholder="Digite o nome do projeto"
          maxLength={100}
          autoFocus
          required
        />
        <Textarea
          label="Descrição"
          value={formData.description}
          onChange={(event) => handleChange("description", event.target.value)}
          error={errors.description}
          placeholder="Descreva o projeto..."
          maxLength={500}
          rows={4}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Select
            label="Status"
            value={formData.status}
            onChange={(event) => handleChange("status", event.target.value as ProjectStatus)}
            options={STATUS_OPTIONS}
          />
          <div className="flex flex-col">
            <label htmlFor="progress" className="mb-1.5 block text-sm font-medium text-fg-muted">
              Progresso ({formData.progress}%)
            </label>
            <input
              id="progress"
              type="range"
              min={0}
              max={100}
              value={formData.progress}
              onChange={(event) => handleChange("progress", Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-bg-hover accent-accent"
            />
            {errors.progress && <p className="mt-1.5 text-sm text-danger" role="alert">{errors.progress}</p>}
          </div>
        </div>
        <Input
          label="URL do projeto (opcional)"
          type="url"
          value={formData.url}
          onChange={(event) => handleChange("url", event.target.value)}
          error={errors.url}
          placeholder="https://exemplo.com"
          maxLength={200}
        />
        <ModalFooter>
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>Cancelar</Button>
          <Button type="submit" isLoading={isLoading}>{initialData ? "Salvar alterações" : "Criar projeto"}</Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
