import * as XLSX from "xlsx";
import { KPIData, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric, formatNumber, formatPercentage } from "./kpi-calculations";

export function exportToExcel(data: KPIData): void {
  const wb = XLSX.utils.book_new();

  const headers = [
    "№",
    "Hudud nomi",
    "Mas'ul xodim",
    // Contract Signing
    "Imzolash - Reja",
    "Imzolash - Amalda",
    "Imzolash - Farq",
    "Imzolash - Foiz",
    // Contract Registration
    "Rasmiylashtirish - Reja",
    "Rasmiylashtirish - Amalda",
    "Rasmiylashtirish - Farq",
    "Rasmiylashtirish - Foiz",
    // Revenue
    "Tushum - Reja",
    "Tushum - Amalda",
    "Tushum - Farq",
    "Tushum - Foiz",
    // Auction
    "Auktsion - Reja",
    "Auktsion - Amalda",
    "Auktsion - Farq",
    "Auktsion - Foiz",
  ];

  function rowToArr(
    idx: number | string,
    regionName: string,
    person: string,
    metrics: KPIData["republic"]["metrics"]
  ): (string | number)[] {
    const row: (string | number)[] = [idx, regionName, person];
    for (const cat of METRIC_CATEGORIES) {
      const c = computeMetric(metrics[cat.key]);
      row.push(
        c.plan ?? 0,
        c.actual ?? 0,
        c.diff ?? 0,
        c.percentage !== null ? `${c.percentage}%` : "—"
      );
    }
    return row;
  }

  // ── Republic summary sheet ──
  const summaryRows: (string | number)[][] = [headers];
  summaryRows.push(
    rowToArr("Barcha", data.republic.regionName, data.republic.responsiblePerson, data.republic.metrics)
  );
  data.regions.forEach((region) => {
    summaryRows.push(
      rowToArr(region.id, region.regionName, region.responsiblePerson, region.metrics)
    );
  });
  const summarySheet = XLSX.utils.aoa_to_sheet(summaryRows);
  XLSX.utils.book_append_sheet(wb, summarySheet, "Umumiy");

  // ── Per-region sheets ──
  data.regions.forEach((region) => {
    if (region.districts.length === 0) return;
    const sheetRows: (string | number)[][] = [headers];
    sheetRows.push(
      rowToArr("Jami", region.regionName, region.responsiblePerson, region.metrics)
    );
    region.districts.forEach((d, i) => {
      sheetRows.push(
        rowToArr(i + 1, d.regionName, d.responsiblePerson, d.metrics)
      );
    });
    const sheet = XLSX.utils.aoa_to_sheet(sheetRows);
    const safeName = region.regionName.replace(/[\\/*?[\]:]/g, "").slice(0, 31);
    XLSX.utils.book_append_sheet(wb, sheet, safeName);
  });

  XLSX.writeFile(
    wb,
    `KPI_${data.period}_${data.year}.xlsx`
  );
}
