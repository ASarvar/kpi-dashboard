import { KPIData, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric } from "./kpi-calculations";

export async function exportToPDF(data: KPIData): Promise<void> {
  const { default: jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a3" });

  const title = `KPI Hisoboti - ${data.period} ${data.year}`;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(title, 14, 14);

  const head = [
    [
      { content: "№", rowSpan: 2 },
      { content: "Hudud", rowSpan: 2 },
      { content: "Mas'ul xodim", rowSpan: 2 },
      { content: "Imzolash", colSpan: 4 },
      { content: "Rasmiylashtirish", colSpan: 4 },
      { content: "Tushum", colSpan: 4 },
      { content: "Auktsion", colSpan: 4 },
    ],
    ["R", "A", "F", "%", "R", "A", "F", "%", "R", "A", "F", "%", "R", "A", "F", "%"],
  ];

  function makeRow(
    idx: string | number,
    name: string,
    person: string,
    metrics: KPIData["republic"]["metrics"]
  ): (string | number)[] {
    const row: (string | number)[] = [idx, name, person];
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

  const body: (string | number)[][] = [];
  body.push(
    makeRow("—", data.republic.regionName, data.republic.responsiblePerson, data.republic.metrics)
  );
  data.regions.forEach((region, i) => {
    body.push(makeRow(i + 1, region.regionName, region.responsiblePerson, region.metrics));
    region.districts.forEach((d, j) => {
      body.push(makeRow(`  ${j + 1}`, `  ${d.regionName}`, d.responsiblePerson, d.metrics));
    });
  });

  autoTable(doc, {
    head,
    body,
    startY: 20,
    styles: { fontSize: 6.5, cellPadding: 1.5 },
    headStyles: { fillColor: [30, 30, 35], textColor: 255, fontStyle: "bold" },
    alternateRowStyles: { fillColor: [248, 248, 250] },
    columnStyles: {
      0: { cellWidth: 8 },
      1: { cellWidth: 38 },
      2: { cellWidth: 28 },
    },
  });

  doc.save(`KPI_${data.period}_${data.year}.pdf`);
}
