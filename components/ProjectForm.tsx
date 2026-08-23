"use client";

import { useState, FormEvent } from "react";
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

function getInitialFormData(initialData: Partial<Project> | null) {
  if (initialData) {
    return {
      name: initialData.name || "",
      description: initialData.description || "",
      status: (initialData.status as ProjectStatus) || "planejado",
      progress: initialData.progress || 0,
      url: initialData.url || "",
    };
  }
  return {
    name: "",
    description: "",
    status: "planejado" as ProjectStatus,
    progress: 0,
    url: "",
  };
}

export function ProjectForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  isLoading = false,
}: ProjectFormProps) {
  const [formData, setFormData] = useState(() => getInitialFormData(initialData));
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});

  const validate = () => {
    const newErrors: Partial<Record<keyof typeof formData, string>> = {};
    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
    if (formData.name.length > 100) newErrors.name = "Nome deve ter no máximo 100 caracteres";
    if (formData.description.length > 500) newErrors.description = "Descrição deve ter no máximo 500 caracteres";
    if (formData.progress < 0 || formData.progress > 100) newErrors.progress = "Progresso deve ser entre 0 e 100";
    if (formData.url && formData.url.length > 200) newErrors.url = "URL deve ter no máximo 200 caracteres";
    if (formData.url && !/^https?:\/\/.+/.test(formData.url)) newErrors.url = "URL deve começar com http:// ou https://";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      onClose();
    }
  };

  const handleChange = (field: keyof typeof formData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <Modal
      key={initialData?.id || "new"}
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? "Editar projeto" : "Novo projeto"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nome do projeto"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
          placeholder="Digite o nome do projeto"
          maxLength={100}
          autoFocus
        />
        <Textarea
          label="Descrição"
          value={formData.description}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange("description", e.target.value)}
          error={errors.description}
          placeholder="Descreva o projeto..."
          maxLength={500}
          rows={3}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Select
            label="Status"
            value={formData.status}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange("status", e.target.value as ProjectStatus)}
            options={STATUS_OPTIONS}
            placeholder="Selecione o status"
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
              onChange={(e) => handleChange("progress", Number(e.target.value))}
              className="h-2 w-full appearance-none bg-zinc-800 rounded-full accent-emerald-500"
            />
            {errors.progress && (
              <p className="mt-1.5 text-sm text-red-400" role="alert">
                {errors.progress}
              </p>
            )}
          </div>
        </div>
        <Input
          label="URL do projeto (opcional)"
          type="url"
          value={formData.url}
          onChange={(e) => handleChange("url", e.target.value)}
          error={errors.url}
          placeholder="https://exemplo.com"
          maxLength={200}
        />
        <ModalFooter>
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isLoading}>
            {initialData ? "Salvar alterações" : "Criar projeto"}
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}