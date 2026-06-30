"use client";

import { ComputedKPIMetric } from "@/types/kpi";
import { getPercentageVariant, variantClasses, formatNumber } from "@/lib/kpi-calculations";
import { cn } from "@/lib/utils";

interface MetricCellProps {
  metric: ComputedKPIMetric;
  isRevenue?: boolean;
  compact?: boolean;
}

export function MetricCell({ metric, isRevenue, compact }: MetricCellProps) {
  const variant = getPercentageVariant(metric.percentage);
  const classes = variantClasses(variant);
  const unit = isRevenue ? "" : "";

  if (compact) {
    return (
      <div className="flex items-center justify-center">
        <span className={cn("inline-block rounded px-1.5 py-0.5 text-xs font-semibold border tabular-nums font-mono", classes.badge)}>
          {metric.percentage !== null ? `${metric.percentage}%` : "—"}
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-px text-right">
      <span className="tabular-nums text-xs text-zinc-500 font-mono px-2">
        {formatNumber(metric.plan)}
      </span>
      <span className={cn("tabular-nums text-xs font-mono px-2 font-medium", classes.text)}>
        {formatNumber(metric.actual)}
      </span>
      <span className={cn("tabular-nums text-xs font-mono px-2", classes.text)}>
        {metric.diff !== null
          ? `${metric.diff >= 0 ? "+" : ""}${formatNumber(metric.diff)}`
          : "—"}
      </span>
      <span className={cn("flex items-center justify-end px-2")}>
        <span className={cn("inline-block rounded px-1.5 py-0.5 text-xs font-semibold border tabular-nums font-mono", classes.badge)}>
          {metric.percentage !== null ? `${metric.percentage}%` : "—"}
        </span>
      </span>
    </div>
  );
}
