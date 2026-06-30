"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DistrictRow, RegionRow, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric, getPercentageVariant, variantClasses } from "@/lib/kpi-calculations";
import { MetricCell } from "./MetricCell";
import { cn } from "@/lib/utils";

interface KPITableRowProps {
  region: RegionRow;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function DistrictTableRow({ district, index }: { district: DistrictRow; index: number }) {
  return (
    <tr className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
      <td className="py-2 px-3 text-xs text-zinc-400 tabular-nums w-10 text-right">{index}</td>
      <td className="py-2 pl-8 pr-3 text-xs text-zinc-600 sticky left-0 bg-white">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-zinc-300 shrink-0" />
          {district.regionName}
        </span>
      </td>
      <td className="py-2 px-3 text-xs text-zinc-500 whitespace-nowrap">{district.responsiblePerson}</td>
      {METRIC_CATEGORIES.map((cat) => (
        <td key={cat.key} className="py-2 px-1 min-w-[220px]">
          <MetricCell metric={computeMetric(district.metrics[cat.key])} isRevenue={cat.key === "revenue"} />
        </td>
      ))}
    </tr>
  );
}

export function KPITableRow({ region, index, isExpanded, onToggle }: KPITableRowProps) {
  const overallPct = (() => {
    const pcts = METRIC_CATEGORIES.map((c) => computeMetric(region.metrics[c.key]).percentage).filter((p): p is number => p !== null);
    if (!pcts.length) return null;
    return Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
  })();
  const variant = getPercentageVariant(overallPct);
  const classes = variantClasses(variant);

  return (
    <>
      <tr
        className={cn(
          "border-b border-zinc-200 cursor-pointer transition-colors",
          isExpanded ? "bg-zinc-50" : "bg-white hover:bg-zinc-50/70"
        )}
        onClick={onToggle}
      >
        <td className="py-2.5 px-3 text-xs text-zinc-400 tabular-nums w-10 text-right">{index}</td>
        <td className="py-2.5 pl-3 pr-3 sticky left-0 bg-inherit">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">
              {isExpanded ? (
                <ChevronDown className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
            </span>
            <span className="text-sm font-medium text-zinc-800">{region.regionName}</span>
            {region.districts.length > 0 && (
              <span className="text-xs text-zinc-400">({region.districts.length})</span>
            )}
          </div>
        </td>
        <td className="py-2.5 px-3 text-xs text-zinc-500 whitespace-nowrap">{region.responsiblePerson}</td>
        {METRIC_CATEGORIES.map((cat) => (
          <td key={cat.key} className="py-2.5 px-1 min-w-[220px]">
            <MetricCell metric={computeMetric(region.metrics[cat.key])} isRevenue={cat.key === "revenue"} />
          </td>
        ))}
      </tr>

      <AnimatePresence initial={false}>
        {isExpanded && region.districts.map((district, i) => (
          <motion.tr
            key={district.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, delay: i * 0.02 }}
            className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors"
          >
            <td className="py-2 px-3 text-xs text-zinc-400 tabular-nums w-10 text-right">{i + 1}</td>
            <td className="py-2 pl-8 pr-3 text-xs text-zinc-600 sticky left-0 bg-white">
              <span className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-zinc-300 shrink-0" />
                {district.regionName}
              </span>
            </td>
            <td className="py-2 px-3 text-xs text-zinc-500 whitespace-nowrap">{district.responsiblePerson}</td>
            {METRIC_CATEGORIES.map((cat) => (
              <td key={cat.key} className="py-2 px-1 min-w-[220px]">
                <MetricCell metric={computeMetric(district.metrics[cat.key])} isRevenue={cat.key === "revenue"} />
              </td>
            ))}
          </motion.tr>
        ))}
      </AnimatePresence>
    </>
  );
}
