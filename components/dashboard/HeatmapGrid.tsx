"use client";

import { motion } from "framer-motion";
import { RegionRow, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric, getPercentageVariant } from "@/lib/kpi-calculations";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface HeatmapGridProps {
  regions: RegionRow[];
}

const CELL_COLORS = {
  achieved: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200",
  near: "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200",
  critical: "bg-red-100 text-red-700 border-red-200 hover:bg-red-100/80",
  empty: "bg-zinc-100 text-zinc-400 border-zinc-200",
};

export function HeatmapGrid({ regions }: HeatmapGridProps) {
  return (
    <TooltipProvider>
      <div className="rounded-xl border border-zinc-200 bg-white overflow-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-zinc-50">
              <th className="py-2.5 px-4 text-left text-xs font-medium text-zinc-500 sticky left-0 bg-zinc-50 min-w-[180px]">
                Viloyat
              </th>
              {METRIC_CATEGORIES.map((cat) => (
                <th key={cat.key} className="py-2.5 px-3 text-center text-xs font-medium text-zinc-500 whitespace-nowrap">
                  {cat.labelShort}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {regions.map((region, ri) => (
              <motion.tr
                key={region.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: ri * 0.02 }}
                className="border-t border-zinc-100"
              >
                <td className="py-2 px-4 text-xs font-medium text-zinc-700 sticky left-0 bg-white whitespace-nowrap">
                  {region.regionName}
                </td>
                {METRIC_CATEGORIES.map((cat) => {
                  const m = computeMetric(region.metrics[cat.key]);
                  const variant = getPercentageVariant(m.percentage);
                  return (
                    <td key={cat.key} className="py-1.5 px-2 text-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div
                            className={cn(
                              "inline-flex items-center justify-center rounded border px-2.5 py-1 text-xs font-semibold tabular-nums font-mono cursor-default transition-colors",
                              CELL_COLORS[variant]
                            )}
                          >
                            {m.percentage !== null ? `${m.percentage}%` : "—"}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="text-xs">
                          <p className="font-semibold">{region.regionName}</p>
                          <p>{cat.labelShort}: Reja {m.plan?.toLocaleString("ru-RU") ?? "—"} / Amalda {m.actual?.toLocaleString("ru-RU") ?? "—"}</p>
                        </TooltipContent>
                      </Tooltip>
                    </td>
                  );
                })}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </TooltipProvider>
  );
}
