import Link from "next/link";
import { ArrowRight, Building2, ClipboardList, UsersRound } from "lucide-react";

const previewStats = [
  { label: "Projects", value: "24", Icon: ClipboardList },
  { label: "Clients", value: "18", Icon: UsersRound },
  { label: "Budget", value: "$1.8M", Icon: Building2 },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-950 text-white">
        <div className="mx-auto grid min-h-[88vh] max-w-7xl gap-10 px-6 py-8 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="flex flex-col justify-center">
            <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-300">
              <Building2 aria-hidden="true" className="h-4 w-4 text-amber-400" />
              <span className="brand-type">BuildFlow</span>
            </div>
            <h1 className="hero-brand-type max-w-3xl text-5xl leading-tight text-white sm:text-6xl">BuildFlow</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Construction estimation and contractor management in one platform.
            </p>
            <div className="mt-8">
              <Link
                href="/dashboard"
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
              >
                Open Dashboard
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-full rounded-lg border border-slate-800 bg-white p-4 shadow-2xl">
              <div className="grid gap-3 sm:grid-cols-3">
                {previewStats.map(({ label, value, Icon }) => (
                  <div key={label} className="rounded-md border border-slate-200 bg-slate-50 p-4">
                    <Icon aria-hidden="true" className="h-5 w-5 text-amber-600" />
                    <p className="mt-4 text-sm text-slate-500">{label}</p>
                    <p className="mt-1 text-2xl font-bold text-slate-950">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-md border border-slate-200">
                {["Lakeview Residence", "Office Fitout", "Road Repair Estimate"].map((item, index) => (
                  <div key={item} className="flex items-center justify-between border-b border-slate-100 p-4 last:border-b-0">
                    <span className="font-semibold text-slate-800">{item}</span>
                    <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                      {index === 0 ? "Estimation" : "Planning"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
