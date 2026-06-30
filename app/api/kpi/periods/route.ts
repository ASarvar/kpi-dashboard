import { NextResponse } from "next/server";
import { ALL_PERIODS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(ALL_PERIODS);
}
