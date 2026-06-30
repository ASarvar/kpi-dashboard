"use client";

import { Search, ChevronsDownUp, ChevronsUpDown, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RegionRow } from "@/types/kpi";

interface FilterToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  selectedRegion: string;
  onRegionChange: (v: string) => void;
  regions: RegionRow[];
  onExpandAll: () => void;
  onCollapseAll: () => void;
  allExpanded: boolean;
  resultCount: number;
}

export function FilterToolbar({
  search,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  regions,
  onExpandAll,
  onCollapseAll,
  allExpanded,
  resultCount,
}: FilterToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-zinc-200 bg-white">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Hudud yoki xodim..."
          className="pl-8 h-8 text-sm border-zinc-200"
        />
        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Region filter */}
      <Select value={selectedRegion} onValueChange={onRegionChange}>
        <SelectTrigger className="h-8 text-sm w-52 border-zinc-200">
          <SelectValue placeholder="Barcha viloyatlar" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Barcha viloyatlar</SelectItem>
          {regions.map((r) => (
            <SelectItem key={r.id} value={String(r.id)}>
              {r.regionName}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Expand/Collapse all */}
      <Button
        variant="outline"
        size="sm"
        className="h-8 text-xs border-zinc-200 text-zinc-600"
        onClick={allExpanded ? onCollapseAll : onExpandAll}
      >
        {allExpanded ? (
          <ChevronsDownUp className="h-3.5 w-3.5 mr-1.5" />
        ) : (
          <ChevronsUpDown className="h-3.5 w-3.5 mr-1.5" />
        )}
        {allExpanded ? "Yopish" : "Ochish"}
      </Button>

      {/* Result count */}
      <span className="ml-auto text-xs text-zinc-400">
        {resultCount} viloyat
      </span>
    </div>
  );
}
