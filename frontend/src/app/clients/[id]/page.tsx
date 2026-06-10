"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { ClientForm } from "@/components/clients/ClientForm";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api";
import type { Client } from "@/lib/types";

export default function ClientDetailPage() {
  const params = useParams<{ id: string }>();
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadClient() {
      try {
        const data = await api.getClient(Number(params.id));
        if (isMounted) setClient(data);
      } catch (loadError) {
        if (isMounted) setError(loadError instanceof Error ? loadError.message : "Unable to load client.");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadClient();
    return () => {
      isMounted = false;
    };
  }, [params.id]);

  return (
    <DashboardLayout>
      {error ? <div className="mb-6 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
      {isLoading ? <div className="h-96 animate-pulse rounded-lg bg-slate-200" /> : client ? <ClientForm initialClient={client} /> : null}
    </DashboardLayout>
  );
}
