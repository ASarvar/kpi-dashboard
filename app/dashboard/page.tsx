"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { useKPIData } from "@/hooks/useKPIData";
import { METRIC_CATEGORIES, Period } from "@/types/kpi";
import { computeMetric, rankRegions, computeOverallPercentage, getPercentageVariant, variantClasses } from "@/lib/kpi-calculations";
import { getMockData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function DashboardContent() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  const { data, isLoading, error } = useKPIData(period, year);

  // Build trend data across Q1–Q4 for the current year
  const trendData = METRIC_CATEGORIES.map((cat) => {
    const points = (["Q1", "Q2", "Q3", "Q4"] as Period[]).map((p) => {
      const d = getMockData(p, year);
      const m = computeMetric(d.republic.metrics[cat.key]);
      return { period: p, value: m.percentage ?? 0 };
    });
    return { cat, points };
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-sm text-zinc-400 animate-pulse">Ma'lumotlar yuklanmoqda...</div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-sm text-red-500">Xato: {error ?? "Ma'lumot topilmadi"}</div>
      </div>
    );
  }

  const ranked = rankRegions(data.regions);
  const top5 = ranked.slice(0, 5);
  const bottom5 = ranked.slice(-5).reverse();

  return (
    <div className="flex-1 p-6 space-y-6 overflow-auto">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {METRIC_CATEGORIES.map((cat, i) => {
          const metric = computeMetric(data.republic.metrics[cat.key]);
          const trend = trendData[i].points;
          return (
            <KPICard
              key={cat.key}
              category={cat}
              metric={metric}
              trendData={trend}
              index={i}
              isRevenue={cat.key === "revenue"}
            />
          );
        })}
      </div>

      {/* Top & Bottom regions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Top 5 */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-zinc-800 mb-3">
            Top-5 - Eng yaxshi natija
          </h3>
          <div className="space-y-2">
            {top5.map((region, i) => {
              const variant = getPercentageVariant(region.overallPct);
              const classes = variantClasses(variant);
              return (
                <div key={region.id} className="flex items-center gap-3">
                  <span className="w-5 text-center text-xs font-bold text-amber-500">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-800 truncate">{region.regionName}</p>
                    <p className="text-xs text-zinc-400 truncate">{region.responsiblePerson}</p>
                  </div>
                  <div className="flex-1 bg-zinc-100 rounded-full h-1.5 mx-2">
                    <div
                      className="h-1.5 rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${Math.min(region.overallPct ?? 0, 100)}%` }}
                    />
                  </div>
                  <span className={cn("text-xs font-semibold tabular-nums font-mono px-2 py-0.5 rounded border", classes.badge)}>
                    {region.overallPct ?? "—"}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom 5 */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-zinc-800 mb-3">
            Diqqat - Past ko'rsatkich
          </h3>
          <div className="space-y-2">
            {bottom5.map((region, i) => {
              const variant = getPercentageVariant(region.overallPct);
              const classes = variantClasses(variant);
              return (
                <div key={region.id} className="flex items-center gap-3">
                  <span className="w-5 text-center text-xs font-bold text-zinc-400">{data.regions.length - i}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-zinc-800 truncate">{region.regionName}</p>
                    <p className="text-xs text-zinc-400 truncate">{region.responsiblePerson}</p>
                  </div>
                  <div className="flex-1 bg-zinc-100 rounded-full h-1.5 mx-2">
                    <div
                      className="h-1.5 rounded-full bg-red-400 transition-all"
                      style={{ width: `${Math.min(region.overallPct ?? 0, 100)}%` }}
                    />
                  </div>
                  <span className={cn("text-xs font-semibold tabular-nums font-mono px-2 py-0.5 rounded border", classes.badge)}>
                    {region.overallPct ?? "—"}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-screen">
      <Suspense fallback={null}>
        <DashboardInner />
      </Suspense>
    </div>
  );
}

function DashboardInner() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  return (
    <>
      <Header title={`Bosh sahifa - ${period} ${year}`} period={period} year={year} />
      <DashboardContent />
    </>
  );
}
