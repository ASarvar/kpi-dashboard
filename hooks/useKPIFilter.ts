"use client";

import { useMemo, useState } from "react";
import { RegionRow } from "@/types/kpi";

export function useKPIFilter(regions: RegionRow[]) {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  const filtered = useMemo(() => {
    let result = regions;

    if (selectedRegion !== "all") {
      result = result.filter((r) => String(r.id) === selectedRegion);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result
        .map((region) => {
          const regionMatch =
            region.regionName.toLowerCase().includes(q) ||
            region.responsiblePerson.toLowerCase().includes(q);
          const matchedDistricts = region.districts.filter(
            (d) =>
              d.regionName.toLowerCase().includes(q) ||
              d.responsiblePerson.toLowerCase().includes(q)
          );
          if (regionMatch) return region;
          if (matchedDistricts.length > 0) {
            return { ...region, districts: matchedDistricts };
          }
          return null;
        })
        .filter((r): r is RegionRow => r !== null);
    }

    return result;
  }, [regions, search, selectedRegion]);

  return { filtered, search, setSearch, selectedRegion, setSelectedRegion };
}
