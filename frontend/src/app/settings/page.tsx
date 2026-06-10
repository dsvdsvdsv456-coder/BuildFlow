import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/Card";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <Card>
        <CardContent>
          <h2 className="text-lg font-semibold text-slate-950">Settings</h2>
          <p className="mt-2 text-sm text-slate-500">Settings are reserved for a later phase.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
