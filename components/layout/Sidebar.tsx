"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Table2,
  TrendingUp,
  LayoutDashboard,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Bosh sahifa",
    active: "bg-blue-50 text-blue-700",
    iconActive: "bg-blue-100 text-blue-600",
  },
  {
    href: "/table",
    icon: Table2,
    label: "KPI Jadvali",
    active: "bg-violet-50 text-violet-700",
    iconActive: "bg-violet-100 text-violet-600",
  },
  {
    href: "/rankings",
    icon: TrendingUp,
    label: "Reyting",
    active: "bg-emerald-50 text-emerald-700",
    iconActive: "bg-emerald-100 text-emerald-600",
  },
  {
    href: "/analytics",
    icon: BarChart3,
    label: "Analitika",
    active: "bg-amber-50 text-amber-700",
    iconActive: "bg-amber-100 text-amber-600",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-60 flex flex-col bg-white border-r border-zinc-100">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-zinc-100">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 shadow-sm">
          <Activity className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-900 leading-tight">KPI Dashboard</p>
          <p className="text-xs text-zinc-400 leading-tight">O'zbekiston Respublikasi</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] uppercase tracking-[0.12em] font-semibold text-zinc-400">
          Navigatsiya
        </p>
        <div className="space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? item.active
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              )}
            >
              <div
                className={cn(
                  "h-7 w-7 rounded-lg flex items-center justify-center shrink-0",
                  isActive ? item.iconActive : "bg-zinc-100 text-zinc-400"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
              </div>
              {item.label}
            </Link>
          );
        })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-zinc-100">
        <p className="text-xs text-zinc-400">© 2025 KPI Monitoring</p>
      </div>
    </aside>
  );
}
