export type ClientType = "INDIVIDUAL" | "BUSINESS" | "DEVELOPER" | "GOVERNMENT";

export type ProjectType =
  | "RESIDENTIAL"
  | "COMMERCIAL"
  | "INDUSTRIAL"
  | "ROAD"
  | "INFRASTRUCTURE"
  | "RENOVATION"
  | "OTHER";

export type ProjectStatus =
  | "PLANNING"
  | "ESTIMATION"
  | "APPROVED"
  | "IN_PROGRESS"
  | "ON_HOLD"
  | "COMPLETED"
  | "CANCELLED";

export type AreaUnit = "SQFT" | "SQM" | "MARLA" | "KANAL" | "ACRE";

export interface Company {
  id: number;
  company_name: string;
  owner_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
  tax_number: string;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  client_type: ClientType;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: number;
  project_name: string;
  project_code: string;
  description: string;
  client: number;
  client_name: string;
  company: number;
  company_name: string;
  location: string;
  city: string;
  project_type: ProjectType;
  status: ProjectStatus;
  start_date: string | null;
  expected_end_date: string | null;
  estimated_budget: string | null;
  actual_budget: string | null;
  total_area: string | null;
  area_unit: AreaUnit;
  created_at: string;
  updated_at: string;
}

export interface DashboardSummary {
  total_projects: number;
  active_projects: number;
  completed_projects: number;
  total_clients: number;
  total_estimated_budget: string;
  recent_projects: Project[];
  projects_by_status: Record<ProjectStatus, number>;
}
