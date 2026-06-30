"use client";

import { useState } from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { KPIData } from "@/types/kpi";
import { exportToExcel } from "@/lib/export-excel";
import { exportToPDF } from "@/lib/export-pdf";

interface ExportButtonProps {
  data: KPIData;
}

export function ExportButton({ data }: ExportButtonProps) {
  const [loading, setLoading] = useState<"excel" | "pdf" | null>(null);

  const handleExcel = async () => {
    setLoading("excel");
    try {
      exportToExcel(data);
    } finally {
      setLoading(null);
    }
  };

  const handlePDF = async () => {
    setLoading("pdf");
    try {
      await exportToPDF(data);
    } finally {
      setLoading(null);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 text-xs border-zinc-200 text-zinc-600"
          disabled={loading !== null}
        >
          <Download className="h-3.5 w-3.5 mr-1.5" />
          {loading ? "Yuklanmoqda..." : "Eksport"}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={handleExcel} className="gap-2 text-sm">
          <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
          Excel (.xlsx)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handlePDF} className="gap-2 text-sm">
          <FileText className="h-4 w-4 text-red-500" />
          PDF hujjati
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
