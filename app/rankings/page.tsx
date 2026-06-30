"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { RankingsTable } from "@/components/dashboard/RankingsTable";
import { useKPIData } from "@/hooks/useKPIData";
import { Period } from "@/types/kpi";

function RankingsContent() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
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

  return (
    <div className="flex-1 overflow-auto p-6">
      <RankingsTable regions={data.regions} />
    </div>
  );
}

function RankingsInner() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  return (
    <>
      <Header title={`Reyting - ${period} ${year}`} period={period} year={year} />
      <RankingsContent />
    </>
  );
}

export default function RankingsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Suspense fallback={null}>
        <RankingsInner />
      </Suspense>
    </div>
  );
}
