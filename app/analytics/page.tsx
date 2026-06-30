"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { HeatmapGrid } from "@/components/dashboard/HeatmapGrid";
import { PeriodComparisonChart } from "@/components/dashboard/PeriodComparisonChart";
import { useKPIData } from "@/hooks/useKPIData";
import { Period } from "@/types/kpi";
import { getMockData } from "@/lib/mock-data";

const PREV_PERIOD: Record<Period, Period | null> = {
  Q1: null,
  Q2: "Q1",
  Q3: "Q2",
  Q4: "Q3",
};

function AnalyticsContent() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q2") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  const { data, isLoading, error } = useKPIData(period, year);

  if (isLoading) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-sm text-zinc-400 animate-pulse">Yuklanmoqda...</div>
    </div>
  );
  if (error || !data) return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-sm text-red-500">Xato: {error}</div>
    </div>
  );

  const prevPeriod = PREV_PERIOD[period];
  const prevData = prevPeriod ? getMockData(prevPeriod, year) : null;

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      {/* Period comparison chart */}
      <PeriodComparisonChart
        currentRegions={data.regions}
        previousRegions={prevData?.regions ?? null}
        currentPeriod={period}
        previousPeriod={prevPeriod}
      />

      {/* Heatmap */}
      <div>
        <h3 className="text-sm font-semibold text-zinc-800 mb-3">KPI issiqlik xaritasi</h3>
        <HeatmapGrid regions={data.regions} />
      </div>
    </div>
  );
}

function AnalyticsInner() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q2") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  return (
    <>
      <Header title={`Analitika - ${period} ${year}`} period={period} year={year} />
      <AnalyticsContent />
    </>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Suspense fallback={null}>
        <AnalyticsInner />
      </Suspense>
    </div>
  );
}
