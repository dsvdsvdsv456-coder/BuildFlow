"use client";

import Link from "next/link";
import { Eye, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/Table";
import type { Project } from "@/lib/types";
import { formatCurrency, projectTypeLabels } from "@/lib/utils";
import { ProjectStatusBadge } from "./ProjectStatusBadge";

export function ProjectTable({ projects, onDelete }: { projects: Project[]; onDelete: (id: number) => void }) {
  if (projects.length === 0) {
    return (
      <Card>
        <CardContent>
          <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">No projects found.</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Project</TableHeaderCell>
            <TableHeaderCell>Client</TableHeaderCell>
            <TableHeaderCell>Type</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Budget</TableHeaderCell>
            <TableHeaderCell className="text-right">Actions</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell>
                <div className="font-semibold text-slate-950">{project.project_name}</div>
                <div className="text-xs text-slate-500">{project.project_code}</div>
              </TableCell>
              <TableCell>{project.client_name || "Not set"}</TableCell>
              <TableCell>{projectTypeLabels[project.project_type]}</TableCell>
              <TableCell>
                <ProjectStatusBadge status={project.status} />
              </TableCell>
              <TableCell>{formatCurrency(project.estimated_budget)}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/projects/${project.id}`}
                    className="focus-ring inline-flex min-h-9 items-center justify-center rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Eye aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Button type="button" variant="ghost" className="min-h-9 px-3" onClick={() => onDelete(project.id)}>
                    <Trash2 aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
