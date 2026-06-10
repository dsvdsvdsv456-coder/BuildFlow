import { API_URL } from "./config";
import type { Client, Company, DashboardSummary, Project } from "./types";

type Payload = Record<string, unknown>;

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    let message = `Request failed with ${response.status}`;
    try {
      const payload = (await response.json()) as { detail?: string; non_field_errors?: string[] } | Record<string, unknown>;
      if ("detail" in payload && payload.detail) {
        message = String(payload.detail);
      } else if ("non_field_errors" in payload && Array.isArray(payload.non_field_errors)) {
        message = payload.non_field_errors.join(" ");
      } else {
        message = Object.entries(payload)
          .map(([field, value]) => `${field}: ${Array.isArray(value) ? value.join(" ") : String(value)}`)
          .join(" ");
      }
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

function jsonBody(payload: Payload) {
  return JSON.stringify(payload);
}

export const api = {
  health: () => request<{ status: string; service: string }>("/health/"),

  getCompanies: () => request<Company[]>("/companies/"),
  getCompany: (id: number) => request<Company>(`/companies/${id}/`),
  createCompany: (payload: Payload) =>
    request<Company>("/companies/", { method: "POST", body: jsonBody(payload) }),
  updateCompany: (id: number, payload: Payload) =>
    request<Company>(`/companies/${id}/`, { method: "PUT", body: jsonBody(payload) }),
  deleteCompany: (id: number) => request<void>(`/companies/${id}/`, { method: "DELETE" }),

  getClients: () => request<Client[]>("/clients/"),
  getClient: (id: number) => request<Client>(`/clients/${id}/`),
  createClient: (payload: Payload) =>
    request<Client>("/clients/", { method: "POST", body: jsonBody(payload) }),
  updateClient: (id: number, payload: Payload) =>
    request<Client>(`/clients/${id}/`, { method: "PUT", body: jsonBody(payload) }),
  deleteClient: (id: number) => request<void>(`/clients/${id}/`, { method: "DELETE" }),

  getProjects: () => request<Project[]>("/projects/"),
  getProjectsByStatus: (status: string) => request<Project[]>(`/projects/by-status/${status}/`),
  getProjectsByClient: (clientId: number) => request<Project[]>(`/projects/by-client/${clientId}/`),
  getProject: (id: number) => request<Project>(`/projects/${id}/`),
  createProject: (payload: Payload) =>
    request<Project>("/projects/", { method: "POST", body: jsonBody(payload) }),
  updateProject: (id: number, payload: Payload) =>
    request<Project>(`/projects/${id}/`, { method: "PUT", body: jsonBody(payload) }),
  deleteProject: (id: number) => request<void>(`/projects/${id}/`, { method: "DELETE" }),

  getDashboardSummary: () => request<DashboardSummary>("/dashboard/summary/"),
};
