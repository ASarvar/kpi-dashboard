"use client";

import { useCallback, useState } from "react";

export function useTableExpansion(defaultExpanded = false) {
  const [expanded, setExpanded] = useState<Set<number>>(new Set());
  const [allExpanded, setAllExpanded] = useState(defaultExpanded);

  const toggle = useCallback((id: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const expandAll = useCallback((ids: number[]) => {
    setExpanded(new Set(ids));
    setAllExpanded(true);
  }, []);

  const collapseAll = useCallback(() => {
    setExpanded(new Set());
    setAllExpanded(false);
  }, []);

  const isExpanded = useCallback(
    (id: number) => expanded.has(id),
    [expanded]
  );

  return { isExpanded, toggle, expandAll, collapseAll, allExpanded };
}
