"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectTable } from "@/components/projects/ProjectTable";
import { api } from "@/lib/api";
import type { Project } from "@/lib/types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProjects() {
    setIsLoading(true);
    setError("");
    try {
      setProjects(await api.getProjects());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load projects.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Delete this project?");
    if (!confirmed) return;

    try {
      await api.deleteProject(id);
      setProjects((current) => current.filter((project) => project.id !== id));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete project.");
    }
  }

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Project Management</h2>
          <p className="mt-1 text-sm text-slate-500">Track construction work from planning through completion.</p>
        </div>
        <Link
          href="/projects/new"
          className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          Add Project
        </Link>
      </div>

      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      {isLoading ? (
        <div className="h-72 animate-pulse rounded-lg bg-slate-200" />
      ) : (
        <ProjectTable projects={projects} onDelete={handleDelete} />
      )}
    </DashboardLayout>
  );
}
