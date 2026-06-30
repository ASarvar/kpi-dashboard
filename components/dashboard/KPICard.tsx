"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import { Tag } from "primereact/tag";
import { ProgressBar } from "primereact/progressbar";
import { MetricCategory } from "@/types/kpi";
import { ComputedKPIMetric } from "@/types/kpi";
import { getPercentageVariant, variantClasses, formatNumber } from "@/lib/kpi-calculations";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  category: MetricCategory;
  metric: ComputedKPIMetric;
  trendData: { period: string; value: number }[];
  index: number;
  isRevenue?: boolean;
}

const ACCENTS = [
  {
    strip: "bg-blue-500",
    iconBg: "bg-blue-100",
    iconDot: "bg-blue-500",
    progressClass: "[&_.p-progressbar-value]:!bg-blue-500",
  },
  {
    strip: "bg-violet-500",
    iconBg: "bg-violet-100",
    iconDot: "bg-violet-500",
    progressClass: "[&_.p-progressbar-value]:!bg-violet-500",
  },
  {
    strip: "bg-emerald-500",
    iconBg: "bg-emerald-100",
    iconDot: "bg-emerald-500",
    progressClass: "[&_.p-progressbar-value]:!bg-emerald-500",
  },
  {
    strip: "bg-amber-500",
    iconBg: "bg-amber-100",
    iconDot: "bg-amber-500",
    progressClass: "[&_.p-progressbar-value]:!bg-amber-500",
  },
];

export function KPICard({ category, metric, trendData, index, isRevenue }: KPICardProps) {
  const variant = getPercentageVariant(metric.percentage);
  const classes = variantClasses(variant);
  const accent = ACCENTS[index % ACCENTS.length];
  const unit = isRevenue ? " so'm" : "";
  const trendDiff =
    trendData.length > 1
      ? trendData[trendData.length - 1].value - trendData[trendData.length - 2].value
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Card className="overflow-hidden border border-zinc-100 shadow-sm rounded-2xl [&_.p-card-body]:p-0">
        <div className={cn("h-1", accent.strip)} />
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={cn("h-9 w-9 rounded-xl flex items-center justify-center", accent.iconBg)}>
                <span className={cn("h-3.5 w-3.5 rounded", accent.iconDot)} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-700 uppercase tracking-wide truncate">
                  {category.labelShort}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400 truncate">{category.labelUz}</p>
              </div>
            </div>
            {trendDiff !== null ? (
              <Tag
                value={`${trendDiff >= 0 ? "+" : ""}${trendDiff.toFixed(1)}%`}
                icon={trendDiff >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                className={cn(
                  "text-xs px-2.5 py-1 rounded-full border",
                  trendDiff >= 0
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                    : "bg-red-50 text-red-600 border-red-100"
                )}
              />
            ) : null}
          </div>

          <div className="mb-4">
            <p className="text-2xl font-bold tabular-nums text-zinc-900 font-mono leading-none">
              {formatNumber(metric.actual, unit)}
            </p>
            <p className="text-xs text-zinc-400 mt-1">Amaldagi qiymat</p>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="rounded-lg bg-zinc-50 p-2">
              <p className="text-[10px] text-zinc-400">Reja</p>
              <p className="text-xs font-semibold tabular-nums text-zinc-900 font-mono">
                {formatNumber(metric.plan, unit)}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-2">
              <p className="text-[10px] text-zinc-400">Farq</p>
              <p className={cn("text-xs font-semibold tabular-nums font-mono", classes.text)}>
                {metric.diff !== null
                  ? `${metric.diff >= 0 ? "+" : ""}${formatNumber(metric.diff, unit)}`
                  : "-"}
              </p>
            </div>
            <div className="rounded-lg bg-zinc-50 p-2">
              <p className="text-[10px] text-zinc-400">Foiz</p>
              <p className={cn("text-xs font-semibold tabular-nums font-mono", classes.text)}>
                {metric.percentage !== null ? `${metric.percentage}%` : "-"}
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] text-zinc-400">Bajarilish</span>
              <span className={cn("text-[11px] font-semibold", classes.text)}>
                {metric.percentage !== null ? `${metric.percentage}%` : "-"}
              </span>
            </div>
            <ProgressBar
              value={Math.min(metric.percentage ?? 0, 100)}
              showValue={false}
              className={cn("h-2 rounded-full bg-zinc-100", accent.progressClass)}
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
