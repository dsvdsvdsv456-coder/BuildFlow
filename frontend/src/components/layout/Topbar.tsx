"use client";

import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/clients": "Clients",
  "/clients/new": "New Client",
  "/projects": "Projects",
  "/projects/new": "New Project",
  "/company": "Company Profile",
  "/settings": "Settings",
};

function getTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.startsWith("/clients/")) return "Client Detail";
  if (pathname.startsWith("/projects/")) return "Project Detail";
  return "BuildFlow";
}

export function Topbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur lg:px-8">
      <div>
        <p className="brand-type text-sm text-amber-700">BuildFlow</p>
        <h1 className="text-2xl font-bold text-slate-950">{getTitle(pathname)}</h1>
      </div>
    </header>
  );
}
