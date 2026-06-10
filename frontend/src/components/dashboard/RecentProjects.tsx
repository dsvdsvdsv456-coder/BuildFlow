import Link from "next/link";

import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import type { Project } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function RecentProjects({ projects }: { projects: Project[] }) {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-base font-semibold text-slate-950">Recent Projects</h2>
      </CardHeader>
      <CardContent className="space-y-3">
        {projects.length === 0 ? (
          <div className="rounded-md border border-dashed border-slate-300 p-6 text-sm text-slate-500">No projects yet.</div>
        ) : (
          projects.map((project) => (
            <Link
              href={`/projects/${project.id}`}
              key={project.id}
              className="focus-ring flex flex-col gap-3 rounded-md border border-slate-100 p-4 transition hover:border-amber-200 hover:bg-amber-50/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-950">{project.project_name}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {project.project_code} / {project.client_name || "No client"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ProjectStatusBadge status={project.status} />
                <span className="text-sm font-semibold text-slate-700">{formatCurrency(project.estimated_budget)}</span>
              </div>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
