"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { api } from "@/lib/api";
import type { Client, ClientType } from "@/lib/types";

type ClientFormState = {
  full_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  client_type: ClientType;
  notes: string;
};

const clientTypeOptions = [
  { value: "INDIVIDUAL", label: "Individual" },
  { value: "BUSINESS", label: "Business" },
  { value: "DEVELOPER", label: "Developer" },
  { value: "GOVERNMENT", label: "Government" },
];

const emptyClient: ClientFormState = {
  full_name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  client_type: "INDIVIDUAL",
  notes: "",
};

function toFormState(client?: Client): ClientFormState {
  if (!client) return emptyClient;
  return {
    full_name: client.full_name,
    phone: client.phone,
    email: client.email,
    address: client.address,
    city: client.city,
    client_type: client.client_type,
    notes: client.notes,
  };
}

export function ClientForm({ initialClient }: { initialClient?: Client }) {
  const router = useRouter();
  const [form, setForm] = useState<ClientFormState>(toFormState(initialClient));
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function updateField(field: keyof ClientFormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");

    try {
      if (initialClient) {
        await api.updateClient(initialClient.id, form);
      } else {
        await api.createClient(form);
      }
      router.push("/clients");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to save client.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form className="grid gap-5" onSubmit={handleSubmit}>
          {error ? <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div> : null}

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Full name"
              name="full_name"
              required
              value={form.full_name}
              onChange={(event) => updateField("full_name", event.target.value)}
            />
            <Select
              label="Client type"
              name="client_type"
              options={clientTypeOptions}
              value={form.client_type}
              onChange={(event) => updateField("client_type", event.target.value)}
            />
            <Input
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
            <Input label="City" name="city" value={form.city} onChange={(event) => updateField("city", event.target.value)} />
            <Input
              label="Address"
              name="address"
              value={form.address}
              onChange={(event) => updateField("address", event.target.value)}
            />
          </div>

          <Textarea label="Notes" name="notes" value={form.notes} onChange={(event) => updateField("notes", event.target.value)} />

          <div className="flex justify-end">
            <Button type="submit" isLoading={isSaving}>
              <Save aria-hidden="true" className="h-4 w-4" />
              Save Client
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
