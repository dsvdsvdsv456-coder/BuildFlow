"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import { ClientTable } from "@/components/clients/ClientTable";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api";
import type { Client } from "@/lib/types";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadClients() {
    setIsLoading(true);
    setError("");
    try {
      setClients(await api.getClients());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load clients.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadClients();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Delete this client?");
    if (!confirmed) return;

    try {
      await api.deleteClient(id);
      setClients((current) => current.filter((client) => client.id !== id));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete client.");
    }
  }

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Client Management</h2>
          <p className="mt-1 text-sm text-slate-500">Maintain project owners, developers, and organizations.</p>
        </div>
        <Link
          href="/clients/new"
          className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          Add Client
        </Link>
      </div>

      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      {isLoading ? (
        <div className="h-72 animate-pulse rounded-lg bg-slate-200" />
      ) : (
        <ClientTable clients={clients} onDelete={handleDelete} />
      )}
    </DashboardLayout>
  );
}
