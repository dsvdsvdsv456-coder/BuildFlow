"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, FolderKanban, LayoutDashboard, Settings, UsersRound } from "lucide-react";

import { classNames } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: UsersRound },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/company", label: "Company", icon: Building2 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-slate-800 bg-slate-950 px-4 py-5 lg:block">
        <Link href="/dashboard" className="focus-ring mb-8 flex items-center gap-3 rounded-md px-2 py-1">
          <span className="brand-type flex h-10 w-10 items-center justify-center rounded-md bg-amber-500 text-slate-950">
            BF
          </span>
          <span>
            <span className="brand-type block text-base text-white">BuildFlow</span>
            <span className="block text-xs text-slate-400">Contractor Management</span>
          </span>
        </Link>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={classNames(
                  "focus-ring flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition",
                  isActive ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white",
                )}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white p-2 shadow-lg lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={classNames(
                "focus-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-md text-xs font-medium",
                isActive ? "bg-amber-100 text-slate-950" : "text-slate-500",
              )}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
