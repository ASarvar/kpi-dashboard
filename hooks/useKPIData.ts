"use client";

import { useCallback, useEffect, useState } from "react";
import { KPIData, Period } from "@/types/kpi";

interface UseKPIDataReturn {
  data: KPIData | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useKPIData(period: Period, year: number): UseKPIDataReturn {
  const [data, setData] = useState<KPIData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/kpi?period=${period}&year=${year}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: KPIData = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xato yuz berdi");
    } finally {
      setIsLoading(false);
    }
  }, [period, year]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}
