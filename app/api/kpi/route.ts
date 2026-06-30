import { NextRequest, NextResponse } from "next/server";
import { getMockData } from "@/lib/mock-data";
import { Period } from "@/types/kpi";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const period = (searchParams.get("period") ?? "Q1") as Period;
  const year = parseInt(searchParams.get("year") ?? "2025", 10);

  const validPeriods: Period[] = ["Q1", "Q2", "Q3", "Q4"];
  if (!validPeriods.includes(period)) {
    return NextResponse.json({ error: "Invalid period" }, { status: 400 });
  }
  if (isNaN(year) || year < 2020 || year > 2030) {
    return NextResponse.json({ error: "Invalid year" }, { status: 400 });
  }

  const data = getMockData(period, year);
  return NextResponse.json(data);
}
