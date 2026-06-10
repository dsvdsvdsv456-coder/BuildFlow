"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { api } from "@/lib/api";
import type { Company } from "@/lib/types";

type CompanyFormState = Omit<Company, "id" | "created_at" | "updated_at">;

const emptyCompany: CompanyFormState = {
  company_name: "",
  owner_name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  country: "",
  tax_number: "",
};

export default function CompanyPage() {
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [form, setForm] = useState<CompanyFormState>(emptyCompany);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadCompany() {
      try {
        const companies = await api.getCompanies();
        const firstCompany = companies[0];
        if (isMounted && firstCompany) {
          setCompanyId(firstCompany.id);
          setForm({
            company_name: firstCompany.company_name,
            owner_name: firstCompany.owner_name,
            phone: firstCompany.phone,
            email: firstCompany.email,
            address: firstCompany.address,
            city: firstCompany.city,
            country: firstCompany.country,
            tax_number: firstCompany.tax_number,
          });
        }
      } catch (loadError) {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Unable to load company profile.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadCompany();
    return () => {
      isMounted = false;
    };
  }, []);

  function updateField(field: keyof CompanyFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    setSavedMessage("");

    try {
      const savedCompany = companyId ? await api.updateCompany(companyId, form) : await api.createCompany(form);
      setCompanyId(savedCompany.id);
      setSavedMessage("Company profile saved.");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to save company profile.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <DashboardLayout>
      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      {savedMessage ? <div className="mb-6 rounded-md bg-emerald-50 p-4 text-sm text-emerald-700">{savedMessage}</div> : null}

      {isLoading ? (
        <div className="h-96 animate-pulse rounded-lg bg-slate-200" />
      ) : (
        <Card>
          <CardContent>
            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Company name"
                  name="company_name"
                  required
                  value={form.company_name}
                  onChange={(event) => updateField("company_name", event.target.value)}
                />
                <Input
                  label="Owner name"
                  name="owner_name"
                  required
                  value={form.owner_name}
                  onChange={(event) => updateField("owner_name", event.target.value)}
                />
                <Input label="Phone" name="phone" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                />
                <Input label="City" name="city" value={form.city} onChange={(event) => updateField("city", event.target.value)} />
                <Input
                  label="Country"
                  name="country"
                  value={form.country}
                  onChange={(event) => updateField("country", event.target.value)}
                />
                <Input
                  label="Tax number"
                  name="tax_number"
                  value={form.tax_number}
                  onChange={(event) => updateField("tax_number", event.target.value)}
                />
              </div>
              <Textarea label="Address" name="address" value={form.address} onChange={(event) => updateField("address", event.target.value)} />
              <div className="flex justify-end">
                <Button type="submit" isLoading={isSaving}>
                  <Save aria-hidden="true" className="h-4 w-4" />
                  Save Company
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
}
