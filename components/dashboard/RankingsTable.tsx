"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { RegionRow, METRIC_CATEGORIES } from "@/types/kpi";
import { computeOverallPercentage, rankRegions, getPercentageVariant, variantClasses, computeMetric } from "@/lib/kpi-calculations";
import { cn } from "@/lib/utils";

interface RankingsTableProps {
  regions: RegionRow[];
}

const VARIANT_FILL: Record<string, string> = {
  achieved: "#059669",
  near: "#d97706",
  critical: "#dc2626",
  empty: "#d4d4d8",
};

export function RankingsTable({ regions }: RankingsTableProps) {
  const ranked = rankRegions(regions);

  const chartData = ranked.map((r) => ({
    name: r.regionName.replace(" viloyati", "").replace(" Respublikasi", "").replace(" shahri", ""),
    value: r.overallPct ?? 0,
    variant: getPercentageVariant(r.overallPct),
  }));

  return (
    <div className="space-y-6">
      {/* Horizontal bar chart */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-zinc-800 mb-4">Umumiy KPI reytingi (%)</h3>
        <ResponsiveContainer width="100%" height={ranked.length * 32 + 20}>
          <BarChart
            layout="vertical"
            data={chartData}
            margin={{ top: 0, right: 60, bottom: 0, left: 0 }}
          >
            <XAxis type="number" domain={[0, 120]} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis
              type="category"
              dataKey="name"
              width={130}
              tick={{ fontSize: 10, fill: "#52525b" }}
              tickLine={false}
              axisLine={false}
            />
            <ReferenceLine x={100} stroke="#e4e4e7" strokeDasharray="3 3" />
            <Tooltip
              cursor={{ fill: "transparent" }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                return (
                  <div className="rounded border border-zinc-200 bg-white px-2.5 py-1.5 text-xs shadow-sm">
                    <span className="font-medium">{payload[0].payload.name}</span>:{" "}
                    <span className="font-bold">{payload[0].value}%</span>
                  </div>
                );
              }}
            />
            <Bar dataKey="value" radius={[0, 3, 3, 0]}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={VARIANT_FILL[entry.variant]} fillOpacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed ranking list */}
      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="py-2.5 px-4 text-left text-xs font-medium text-zinc-500 w-10">#</th>
              <th className="py-2.5 px-4 text-left text-xs font-medium text-zinc-500">Viloyat</th>
              <th className="py-2.5 px-4 text-left text-xs font-medium text-zinc-500">Mas'ul</th>
              {METRIC_CATEGORIES.map((c) => (
                <th key={c.key} className="py-2.5 px-4 text-right text-xs font-medium text-zinc-500 whitespace-nowrap">
                  {c.labelShort}
                </th>
              ))}
              <th className="py-2.5 px-4 text-right text-xs font-medium text-zinc-500">Jami %</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((region, i) => {
              const variant = getPercentageVariant(region.overallPct);
              const classes = variantClasses(variant);
              return (
                <motion.tr
                  key={region.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-zinc-100 hover:bg-zinc-50 transition-colors"
                >
                  <td className="py-2.5 px-4 text-xs text-zinc-400 font-mono">
                    {i < 3 ? (
                      <span className={cn("font-bold", i === 0 ? "text-amber-500" : i === 1 ? "text-zinc-500" : "text-orange-600")}>
                        {i + 1}
                      </span>
                    ) : (
                      i + 1
                    )}
                  </td>
                  <td className="py-2.5 px-4 text-sm font-medium text-zinc-800">{region.regionName}</td>
                  <td className="py-2.5 px-4 text-xs text-zinc-500 whitespace-nowrap">{region.responsiblePerson}</td>
                  {METRIC_CATEGORIES.map((cat) => {
                    const m = computeMetric(region.metrics[cat.key]);
                    const v = getPercentageVariant(m.percentage);
                    const c = variantClasses(v);
                    return (
                      <td key={cat.key} className="py-2.5 px-4 text-right">
                        <span className={cn("inline-block rounded px-1.5 py-0.5 text-xs font-semibold border tabular-nums font-mono", c.badge)}>
                          {m.percentage !== null ? `${m.percentage}%` : "—"}
                        </span>
                      </td>
                    );
                  })}
                  <td className="py-2.5 px-4 text-right">
                    <span className={cn("inline-block rounded px-2 py-0.5 text-sm font-bold border tabular-nums font-mono", classes.badge)}>
                      {region.overallPct !== null ? `${region.overallPct}%` : "—"}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
