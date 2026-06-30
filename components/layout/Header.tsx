"use client";

import { Suspense } from "react";
import { Bell } from "lucide-react";
import { Avatar } from "primereact/avatar";
import { Period } from "@/types/kpi";
import { PeriodSelector } from "./PeriodSelector";

interface HeaderProps {
  title: string;
  period: Period;
  year: number;
}

export function Header({ title, period, year }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-zinc-100 bg-white/95 backdrop-blur-sm px-6">
      <h1 className="text-sm font-bold text-zinc-900">{title}</h1>
      <div className="flex items-center gap-3">
        <Suspense fallback={null}>
          <PeriodSelector period={period} year={year} />
        </Suspense>
        <button
          type="button"
          className="relative h-8 w-8 rounded-lg border border-zinc-200 text-zinc-500 flex items-center justify-center hover:bg-zinc-50"
          aria-label="Bildirishnomalar"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-blue-500" />
        </button>
        <Avatar label="UZ" shape="circle" className="bg-blue-600 text-white" />
      </div>
    </header>
  );
}
