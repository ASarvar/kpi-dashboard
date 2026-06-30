import {
  ComputedKPIMetric,
  ComputedKPIMetrics,
  DistrictRow,
  KPIMetric,
  KPIMetrics,
  PercentageVariant,
  RegionRow,
} from "@/types/kpi";

export function computeMetric(metric: KPIMetric): ComputedKPIMetric {
  const { plan, actual } = metric;
  if (plan === null || actual === null) {
    return { plan, actual, diff: null, percentage: null };
  }
  const diff = actual - plan;
  const percentage = plan === 0 ? null : Math.round((actual / plan) * 100);
  return { plan, actual, diff, percentage };
}

export function computeMetrics(metrics: KPIMetrics): ComputedKPIMetrics {
  return {
    contractSigning: computeMetric(metrics.contractSigning),
    contractRegistration: computeMetric(metrics.contractRegistration),
    revenue: computeMetric(metrics.revenue),
    auction: computeMetric(metrics.auction),
  };
}

export function getPercentageVariant(pct: number | null): PercentageVariant {
  if (pct === null) return "empty";
  if (pct >= 100) return "achieved";
  if (pct >= 80) return "near";
  return "critical";
}

export function variantClasses(variant: PercentageVariant): {
  text: string;
  bg: string;
  badge: string;
} {
  switch (variant) {
    case "achieved":
      return {
        text: "text-emerald-700",
        bg: "bg-emerald-50",
        badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
      };
    case "near":
      return {
        text: "text-amber-700",
        bg: "bg-amber-50",
        badge: "bg-amber-100 text-amber-700 border-amber-200",
      };
    case "critical":
      return {
        text: "text-red-600",
        bg: "bg-red-50",
        badge: "bg-red-100 text-red-600 border-red-200",
      };
    default:
      return {
        text: "text-zinc-400",
        bg: "bg-zinc-50",
        badge: "bg-zinc-100 text-zinc-400 border-zinc-200",
      };
  }
}

export function computeOverallPercentage(metrics: KPIMetrics): number | null {
  const computed = computeMetrics(metrics);
  const pcts = [
    computed.contractSigning.percentage,
    computed.contractRegistration.percentage,
    computed.revenue.percentage,
    computed.auction.percentage,
  ].filter((p): p is number => p !== null);
  if (pcts.length === 0) return null;
  return Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length);
}

export function computeRegionTotals(districts: DistrictRow[]): KPIMetrics {
  const sum = (fn: (d: DistrictRow) => number | null): number | null => {
    const vals = districts.map(fn).filter((v): v is number => v !== null);
    return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) : null;
  };
  return {
    contractSigning: {
      plan: sum((d) => d.metrics.contractSigning.plan),
      actual: sum((d) => d.metrics.contractSigning.actual),
    },
    contractRegistration: {
      plan: sum((d) => d.metrics.contractRegistration.plan),
      actual: sum((d) => d.metrics.contractRegistration.actual),
    },
    revenue: {
      plan: sum((d) => d.metrics.revenue.plan),
      actual: sum((d) => d.metrics.revenue.actual),
    },
    auction: {
      plan: sum((d) => d.metrics.auction.plan),
      actual: sum((d) => d.metrics.auction.actual),
    },
  };
}

export function rankRegions(
  regions: RegionRow[]
): (RegionRow & { overallPct: number | null; rank: number })[] {
  return regions
    .map((r) => ({
      ...r,
      overallPct: computeOverallPercentage(r.metrics),
    }))
    .sort((a, b) => {
      if (a.overallPct === null) return 1;
      if (b.overallPct === null) return -1;
      return b.overallPct - a.overallPct;
    })
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

export function formatNumber(value: number | null, unit = ""): string {
  if (value === null) return "—";
  return `${value.toLocaleString("ru-RU")}${unit}`;
}

export function formatPercentage(value: number | null): string {
  if (value === null) return "—";
  return `${value}%`;
}
