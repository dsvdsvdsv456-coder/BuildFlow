import { Badge } from "@/components/ui/Badge";
import type { ProjectStatus } from "@/lib/types";
import { projectStatusLabels } from "@/lib/utils";

const tones: Record<ProjectStatus, "slate" | "amber" | "green" | "red" | "blue"> = {
  PLANNING: "slate",
  ESTIMATION: "amber",
  APPROVED: "blue",
  IN_PROGRESS: "blue",
  ON_HOLD: "amber",
  COMPLETED: "green",
  CANCELLED: "red",
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge tone={tones[status]}>{projectStatusLabels[status]}</Badge>;
}
