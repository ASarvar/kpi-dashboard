export type Period = "Q1" | "Q2" | "Q3" | "Q4";

export interface PeriodKey {
  period: Period;
  year: number;
}

export interface KPIMetric {
  plan: number | null;
  actual: number | null;
}

export interface ComputedKPIMetric extends KPIMetric {
  diff: number | null;
  percentage: number | null;
}

export interface KPIMetrics {
  contractSigning: KPIMetric;
  contractRegistration: KPIMetric;
  revenue: KPIMetric;
  auction: KPIMetric;
}

export interface ComputedKPIMetrics {
  contractSigning: ComputedKPIMetric;
  contractRegistration: ComputedKPIMetric;
  revenue: ComputedKPIMetric;
  auction: ComputedKPIMetric;
}

export interface DistrictRow {
  id: number;
  regionName: string;
  responsiblePerson: string;
  metrics: KPIMetrics;
}

export interface RegionRow extends DistrictRow {
  districts: DistrictRow[];
}

export interface KPIData {
  period: Period;
  year: number;
  republic: RegionRow;
  regions: RegionRow[];
}

export type PercentageVariant = "achieved" | "near" | "critical" | "empty";

export interface MetricCategory {
  key: keyof KPIMetrics;
  labelUz: string;
  labelShort: string;
}

export const METRIC_CATEGORIES: MetricCategory[] = [
  {
    key: "contractSigning",
    labelUz: "O'tuvchi shartnomalarni imzolash",
    labelShort: "Imzolash",
  },
  {
    key: "contractRegistration",
    labelUz: "O'tuvchi shartnomalarni rasmiylashtirish",
    labelShort: "Rasmiylashtirish",
  },
  { key: "revenue", labelUz: "Tushum", labelShort: "Tushum" },
  {
    key: "auction",
    labelUz: "Auktsion savdolariga chiqarish",
    labelShort: "Auktsion",
  },
];
