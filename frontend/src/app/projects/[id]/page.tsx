"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectForm } from "@/components/projects/ProjectForm";
import { Card, CardContent } from "@/components/ui/Card";
import { api } from "@/lib/api";
import type { Project } from "@/lib/types";
import { formatCurrency, formatDate, projectStatusLabels, projectTypeLabels } from "@/lib/utils";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProject() {
      try {
        const data = await api.getProject(Number(params.id));
        if (isMounted) setProject(data);
      } catch (loadError) {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Unable to load project.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadProject();
    return () => {
      isMounted = false;
    };
  }, [params.id]);

  return (
    <DashboardLayout>
      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      {isLoading ? (
        <div className="h-96 animate-pulse rounded-lg bg-slate-200" />
      ) : project ? (
        <div className="space-y-6">
          <Card>
            <CardContent className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <p className="text-sm font-semibold text-amber-700">{project.project_code}</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-950">{project.project_name}</h2>
                <p className="mt-2 text-sm text-slate-500">
                  {project.client_name || "No client"} / {project.city || "City not set"} / {projectTypeLabels[project.project_type]}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-3 md:text-right">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Status</p>
                  <p className="mt-1 font-bold text-slate-950">{projectStatusLabels[project.status]}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Budget</p>
                  <p className="mt-1 font-bold text-slate-950">{formatCurrency(project.estimated_budget)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">Start</p>
                  <p className="mt-1 font-bold text-slate-950">{formatDate(project.start_date)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <ProjectForm initialProject={project} />
        </div>
      ) : null}
    </DashboardLayout>
  );
}
