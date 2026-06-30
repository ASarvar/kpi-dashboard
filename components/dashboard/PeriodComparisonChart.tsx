"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { RegionRow, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric, computeOverallPercentage } from "@/lib/kpi-calculations";

interface PeriodComparisonChartProps {
  currentRegions: RegionRow[];
  previousRegions: RegionRow[] | null;
  currentPeriod: string;
  previousPeriod: string | null;
}

export function PeriodComparisonChart({
  currentRegions,
  previousRegions,
  currentPeriod,
  previousPeriod,
}: PeriodComparisonChartProps) {
  const data = currentRegions.map((region) => {
    const shortName = region.regionName
      .replace(" viloyati", "")
      .replace(" Respublikasi", "")
      .replace(" shahri", "");
    const curPct = computeOverallPercentage(region.metrics) ?? 0;
    const prevRegion = previousRegions?.find((r) => r.id === region.id);
    const prevPct = prevRegion ? (computeOverallPercentage(prevRegion.metrics) ?? 0) : null;
    return { name: shortName, [currentPeriod]: curPct, ...(prevPct !== null ? { [previousPeriod!]: prevPct } : {}) };
  });

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5">
      <h3 className="text-sm font-semibold text-zinc-800 mb-4">
        Umumiy KPI foizi - {currentPeriod}
        {previousPeriod && ` vs ${previousPeriod}`}
      </h3>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 60, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 9, fill: "#71717a" }}
            tickLine={false}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#71717a" }}
            tickLine={false}
            axisLine={false}
            domain={[0, 120]}
          />
          <ReferenceLine y={100} stroke="#d1d5db" strokeDasharray="4 4" />
          <Tooltip
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <div className="rounded border border-zinc-200 bg-white px-3 py-2 text-xs shadow-sm space-y-1">
                  <p className="font-semibold text-zinc-800">{label}</p>
                  {payload.map((p, idx) => (
                    <p key={idx} style={{ color: p.color as string }}>
                      {String(p.dataKey)}: <span className="font-bold">{p.value}%</span>
                    </p>
                  ))}
                </div>
              );
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, paddingTop: 12 }}
          />
          <Bar dataKey={currentPeriod} fill="#3b82f6" radius={[3, 3, 0, 0]} maxBarSize={20} />
          {previousPeriod && (
            <Bar dataKey={previousPeriod} fill="#d1d5db" radius={[3, 3, 0, 0]} maxBarSize={20} />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
