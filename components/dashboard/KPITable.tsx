"use client";

import { RegionRow, METRIC_CATEGORIES } from "@/types/kpi";
import { computeMetric, getPercentageVariant, variantClasses, computeOverallPercentage } from "@/lib/kpi-calculations";
import { KPITableRow } from "./KPITableRow";
import { useTableExpansion } from "@/hooks/useTableExpansion";
import { FilterToolbar } from "./FilterToolbar";
import { useKPIFilter } from "@/hooks/useKPIFilter";
import { ExportButton } from "./ExportButton";
import { KPIData } from "@/types/kpi";

interface KPITableProps {
  data: KPIData;
}

export function KPITable({ data }: KPITableProps) {
  const { filtered, search, setSearch, selectedRegion, setSelectedRegion } =
    useKPIFilter(data.regions);
  const { isExpanded, toggle, expandAll, collapseAll, allExpanded } =
    useTableExpansion();

  const handleExpandAll = () =>
    expandAll(filtered.map((r) => r.id));

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-200">
        <FilterToolbar
          search={search}
          onSearchChange={setSearch}
          selectedRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          regions={data.regions}
          onExpandAll={handleExpandAll}
          onCollapseAll={collapseAll}
          allExpanded={allExpanded}
          resultCount={filtered.length}
        />
        <ExportButton data={data} />
      </div>

      {/* Scrollable table */}
      <div className="flex-1 overflow-auto">
        <table className="w-max min-w-full border-collapse text-sm">
          <thead className="sticky top-0 z-10">
            <tr className="bg-zinc-900 text-white">
              <th className="py-2.5 px-3 text-left text-xs font-medium text-zinc-400 w-10">№</th>
              <th className="py-2.5 px-3 text-left text-xs font-medium text-zinc-400 sticky left-0 bg-zinc-900 min-w-[220px]">
                Hudud
              </th>
              <th className="py-2.5 px-3 text-left text-xs font-medium text-zinc-400 whitespace-nowrap">
                Mas'ul xodim
              </th>
              {METRIC_CATEGORIES.map((cat) => (
                <th
                  key={cat.key}
                  className="py-2.5 px-1 text-xs font-medium text-zinc-400 min-w-[220px]"
                >
                  <div className="text-center mb-1 text-white font-semibold">{cat.labelShort}</div>
                  <div className="grid grid-cols-4 gap-px text-right">
                    <span className="px-2 text-zinc-500">Reja</span>
                    <span className="px-2 text-zinc-500">Amal</span>
                    <span className="px-2 text-zinc-500">Farq</span>
                    <span className="px-2 text-zinc-500">Foiz</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Republic summary row */}
            <tr className="bg-zinc-100 border-b-2 border-zinc-300">
              <td className="py-2.5 px-3 text-xs text-zinc-400">—</td>
              <td className="py-2.5 px-3 sticky left-0 bg-zinc-100">
                <span className="text-sm font-bold text-zinc-900">{data.republic.regionName}</span>
              </td>
              <td className="py-2.5 px-3 text-xs text-zinc-500">—</td>
              {METRIC_CATEGORIES.map((cat) => (
                <td key={cat.key} className="py-2.5 px-1 min-w-[220px]">
                  <div className="grid grid-cols-4 gap-px text-right font-semibold">
                    {(() => {
                      const m = computeMetric(data.republic.metrics[cat.key]);
                      const v = getPercentageVariant(m.percentage);
                      const c = variantClasses(v);
                      return (
                        <>
                          <span className="tabular-nums text-xs text-zinc-600 font-mono px-2">{m.plan?.toLocaleString("ru-RU") ?? "—"}</span>
                          <span className={`tabular-nums text-xs font-mono px-2 ${c.text}`}>{m.actual?.toLocaleString("ru-RU") ?? "—"}</span>
                          <span className={`tabular-nums text-xs font-mono px-2 ${c.text}`}>{m.diff !== null ? `${m.diff >= 0 ? "+" : ""}${m.diff.toLocaleString("ru-RU")}` : "—"}</span>
                          <span className="flex items-center justify-end px-2">
                            <span className={`inline-block rounded px-1.5 py-0.5 text-xs font-semibold border tabular-nums font-mono ${c.badge}`}>
                              {m.percentage !== null ? `${m.percentage}%` : "—"}
                            </span>
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </td>
              ))}
            </tr>

            {filtered.map((region, i) => (
              <KPITableRow
                key={region.id}
                region={region}
                index={i + 1}
                isExpanded={isExpanded(region.id)}
                onToggle={() => toggle(region.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
