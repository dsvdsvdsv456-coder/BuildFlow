"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select, type SelectOption } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { api } from "@/lib/api";
import type { AreaUnit, Client, Company, Project, ProjectStatus, ProjectType } from "@/lib/types";

type ProjectFormState = {
  project_name: string;
  project_code: string;
  description: string;
  client: string;
  company: string;
  location: string;
  city: string;
  project_type: ProjectType;
  status: ProjectStatus;
  start_date: string;
  expected_end_date: string;
  estimated_budget: string;
  actual_budget: string;
  total_area: string;
  area_unit: AreaUnit;
};

const projectTypeOptions: SelectOption[] = [
  { value: "RESIDENTIAL", label: "Residential" },
  { value: "COMMERCIAL", label: "Commercial" },
  { value: "INDUSTRIAL", label: "Industrial" },
  { value: "ROAD", label: "Road" },
  { value: "INFRASTRUCTURE", label: "Infrastructure" },
  { value: "RENOVATION", label: "Renovation" },
  { value: "OTHER", label: "Other" },
];

const statusOptions: SelectOption[] = [
  { value: "PLANNING", label: "Planning" },
  { value: "ESTIMATION", label: "Estimation" },
  { value: "APPROVED", label: "Approved" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "ON_HOLD", label: "On Hold" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

const areaOptions: SelectOption[] = [
  { value: "SQFT", label: "Square feet" },
  { value: "SQM", label: "Square meters" },
  { value: "MARLA", label: "Marla" },
  { value: "KANAL", label: "Kanal" },
  { value: "ACRE", label: "Acre" },
];

const emptyProject: ProjectFormState = {
  project_name: "",
  project_code: "",
  description: "",
  client: "",
  company: "",
  location: "",
  city: "",
  project_type: "RESIDENTIAL",
  status: "PLANNING",
  start_date: "",
  expected_end_date: "",
  estimated_budget: "",
  actual_budget: "",
  total_area: "",
  area_unit: "SQFT",
};

function toFormState(project?: Project): ProjectFormState {
  if (!project) return emptyProject;
  return {
    project_name: project.project_name,
    project_code: project.project_code,
    description: project.description,
    client: String(project.client),
    company: String(project.company),
    location: project.location,
    city: project.city,
    project_type: project.project_type,
    status: project.status,
    start_date: project.start_date ?? "",
    expected_end_date: project.expected_end_date ?? "",
    estimated_budget: project.estimated_budget ?? "",
    actual_budget: project.actual_budget ?? "",
    total_area: project.total_area ?? "",
    area_unit: project.area_unit,
  };
}

function emptyToNull(value: string) {
  return value.trim() === "" ? null : value;
}

export function ProjectForm({ initialProject }: { initialProject?: Project }) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectFormState>(toFormState(initialProject));
  const [clients, setClients] = useState<Client[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadOptions() {
      try {
        const [clientList, companyList] = await Promise.all([api.getClients(), api.getCompanies()]);
        if (!isMounted) return;
        setClients(clientList);
        setCompanies(companyList);
        setForm((current) => ({
          ...current,
          client: current.client || (clientList[0] ? String(clientList[0].id) : ""),
          company: current.company || (companyList[0] ? String(companyList[0].id) : ""),
        }));
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : "Unable to load form data.");
        }
      } finally {
        if (isMounted) setIsLoadingOptions(false);
      }
    }

    loadOptions();
    return () => {
      isMounted = false;
    };
  }, []);

  function updateField(field: keyof ProjectFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");

    const payload = {
      ...form,
      client: Number(form.client),
      company: Number(form.company),
      start_date: emptyToNull(form.start_date),
      expected_end_date: emptyToNull(form.expected_end_date),
      estimated_budget: emptyToNull(form.estimated_budget),
      actual_budget: emptyToNull(form.actual_budget),
      total_area: emptyToNull(form.total_area),
    };

    try {
      if (initialProject) {
        await api.updateProject(initialProject.id, payload);
      } else {
        await api.createProject(payload);
      }
      router.push("/projects");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to save project.");
    } finally {
      setIsSaving(false);
    }
  }

  const clientOptions = clients.map((client) => ({ value: String(client.id), label: client.full_name }));
  const companyOptions = companies.map((company) => ({ value: String(company.id), label: company.company_name }));
  const missingDependencies = !isLoadingOptions && (clients.length === 0 || companies.length === 0);

  return (
    <Card>
      <CardContent>
        <form className="grid gap-5" onSubmit={handleSubmit}>
          {error ? <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}
          {missingDependencies ? (
            <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Add at least one client and one company before saving projects.{" "}
              <Link className="font-semibold underline" href="/clients/new">
                New client
              </Link>
              {" / "}
              <Link className="font-semibold underline" href="/company">
                Company profile
              </Link>
            </div>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Project name"
              name="project_name"
              required
              value={form.project_name}
              onChange={(event) => updateField("project_name", event.target.value)}
            />
            <Input
              label="Project code"
              name="project_code"
              required
              value={form.project_code}
              onChange={(event) => updateField("project_code", event.target.value)}
            />
            <Select
              label="Client"
              name="client"
              required
              options={clientOptions}
              placeholder={isLoadingOptions ? "Loading clients" : "Select client"}
              value={form.client}
              onChange={(event) => updateField("client", event.target.value)}
            />
            <Select
              label="Company"
              name="company"
              required
              options={companyOptions}
              placeholder={isLoadingOptions ? "Loading companies" : "Select company"}
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
            />
            <Input
              label="Location"
              name="location"
              value={form.location}
              onChange={(event) => updateField("location", event.target.value)}
            />
            <Input label="City" name="city" value={form.city} onChange={(event) => updateField("city", event.target.value)} />
            <Select
              label="Project type"
              name="project_type"
              options={projectTypeOptions}
              value={form.project_type}
              onChange={(event) => updateField("project_type", event.target.value)}
            />
            <Select
              label="Status"
              name="status"
              options={statusOptions}
              value={form.status}
              onChange={(event) => updateField("status", event.target.value)}
            />
            <Input
              label="Start date"
              name="start_date"
              type="date"
              value={form.start_date}
              onChange={(event) => updateField("start_date", event.target.value)}
            />
            <Input
              label="Expected end date"
              name="expected_end_date"
              type="date"
              value={form.expected_end_date}
              onChange={(event) => updateField("expected_end_date", event.target.value)}
            />
            <Input
              label="Estimated budget"
              name="estimated_budget"
              inputMode="decimal"
              value={form.estimated_budget}
              onChange={(event) => updateField("estimated_budget", event.target.value)}
            />
            <Input
              label="Actual budget"
              name="actual_budget"
              inputMode="decimal"
              value={form.actual_budget}
              onChange={(event) => updateField("actual_budget", event.target.value)}
            />
            <Input
              label="Total area"
              name="total_area"
              inputMode="decimal"
              value={form.total_area}
              onChange={(event) => updateField("total_area", event.target.value)}
            />
            <Select
              label="Area unit"
              name="area_unit"
              options={areaOptions}
              value={form.area_unit}
              onChange={(event) => updateField("area_unit", event.target.value)}
            />
          </div>

          <Textarea
            label="Description"
            name="description"
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
          />

          <div className="flex justify-end">
            <Button type="submit" isLoading={isSaving} disabled={missingDependencies}>
              <Save aria-hidden="true" className="h-4 w-4" />
              Save Project
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
