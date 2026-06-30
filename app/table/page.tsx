"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { KPITable } from "@/components/dashboard/KPITable";
import { useKPIData } from "@/hooks/useKPIData";
import { Period } from "@/types/kpi";

function TableContent() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  const { data, isLoading, error } = useKPIData(period, year);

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
  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <KPITable data={data} />
    </div>
  );
}

function TableInner() {
  const searchParams = useSearchParams();
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);
  return (
    <>
      <Header title={`KPI Jadvali - ${period} ${year}`} period={period} year={year} />
      <TableContent />
    </>
  );
}

export default function TablePage() {
  return (
    <div className="flex flex-col h-screen">
      <Suspense fallback={null}>
        <TableInner />
      </Suspense>
    </div>
  );
}
