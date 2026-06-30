"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Period } from "@/types/kpi";
import { cn } from "@/lib/utils";

const PERIODS: Period[] = ["Q1", "Q2", "Q3", "Q4"];
const YEARS = [2024, 2025, 2026];

interface PeriodSelectorProps {
  period: Period;
  year: number;
}

export function PeriodSelector({ period, year }: PeriodSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const navigate = (p: Period, y: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("period", p);
    params.set("year", String(y));
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Year selector */}
      <select
        value={year}
        onChange={(e) => navigate(period, parseInt(e.target.value))}
        className="h-8 rounded-md border border-zinc-200 bg-white px-2 text-sm text-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400"
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Period tabs */}
      <div className="flex rounded-md border border-zinc-200 bg-zinc-50 p-0.5">
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => navigate(p, year)}
            className={cn(
              "rounded px-3 py-1 text-sm font-medium transition-colors",
              period === p
                ? "bg-zinc-900 text-white shadow-sm"
                : "text-zinc-500 hover:text-zinc-900"
            )}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
