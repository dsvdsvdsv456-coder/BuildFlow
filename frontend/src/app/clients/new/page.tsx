import { ClientForm } from "@/components/clients/ClientForm";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function NewClientPage() {
  return (
    <DashboardLayout>
      <ClientForm />
    </DashboardLayout>
  );
}
