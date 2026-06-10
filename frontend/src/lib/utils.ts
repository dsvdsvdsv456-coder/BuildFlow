import type { ClientType, ProjectStatus, ProjectType } from "./types";

export function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value: string | number | null | undefined) {
  const amount = Number(value ?? 0);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "Not set";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export const clientTypeLabels: Record<ClientType, string> = {
  INDIVIDUAL: "Individual",
  BUSINESS: "Business",
  DEVELOPER: "Developer",
  GOVERNMENT: "Government",
};

export const projectTypeLabels: Record<ProjectType, string> = {
  RESIDENTIAL: "Residential",
  COMMERCIAL: "Commercial",
  INDUSTRIAL: "Industrial",
  ROAD: "Road",
  INFRASTRUCTURE: "Infrastructure",
  RENOVATION: "Renovation",
  OTHER: "Other",
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  PLANNING: "Planning",
  ESTIMATION: "Estimation",
  APPROVED: "Approved",
  IN_PROGRESS: "In Progress",
  ON_HOLD: "On Hold",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};
