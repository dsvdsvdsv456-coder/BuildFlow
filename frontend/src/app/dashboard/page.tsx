"use client";

import { useEffect, useState } from "react";
import { Building2, CheckCircle2, ClipboardList, DollarSign, UsersRound } from "lucide-react";

import { RecentProjects } from "@/components/dashboard/RecentProjects";
import { StatCard } from "@/components/dashboard/StatCard";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { api } from "@/lib/api";
import type { DashboardSummary } from "@/lib/types";
import { formatCurrency, projectStatusLabels } from "@/lib/utils";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadSummary() {
      try {
        const data = await api.getDashboardSummary();
        if (isMounted) setSummary(data);
      } catch (loadError) {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Unable to load dashboard.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadSummary();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <DashboardLayout>
      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-32 animate-pulse rounded-lg bg-slate-200" />
          ))}
        </div>
      ) : summary ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total Projects" value={summary.total_projects} icon={<ClipboardList className="h-5 w-5" />} />
            <StatCard label="Active Projects" value={summary.active_projects} icon={<Building2 className="h-5 w-5" />} />
            <StatCard label="Completed" value={summary.completed_projects} icon={<CheckCircle2 className="h-5 w-5" />} />
            <StatCard label="Clients" value={summary.total_clients} icon={<UsersRound className="h-5 w-5" />} />
            <StatCard
              label="Estimated Budget"
              value={formatCurrency(summary.total_estimated_budget)}
              icon={<DollarSign className="h-5 w-5" />}
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
            <RecentProjects projects={summary.recent_projects} />
            <Card>
              <CardHeader>
                <h2 className="text-base font-semibold text-slate-950">Projects by Status</h2>
              </CardHeader>
              <CardContent className="space-y-3">
                {Object.keys(summary.projects_by_status).length ? (
                  Object.entries(summary.projects_by_status).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between rounded-md bg-slate-50 p-3">
                      <span className="text-sm font-medium text-slate-700">
                        {projectStatusLabels[status as keyof typeof projectStatusLabels] ?? status}
                      </span>
                      <span className="font-bold text-slate-950">{count}</span>
                    </div>
                  ))
                ) : (
                  <p className="rounded-md border border-dashed border-slate-200 p-4 text-sm text-slate-500">
                    No project statuses yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">No dashboard data.</div>
      )}
    </DashboardLayout>
  );
}
