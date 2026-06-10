import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectForm } from "@/components/projects/ProjectForm";

export default function NewProjectPage() {
  return (
    <DashboardLayout>
      <ProjectForm />
    </DashboardLayout>
  );
}
