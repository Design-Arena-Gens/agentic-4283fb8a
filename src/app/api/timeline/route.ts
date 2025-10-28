import { NextResponse } from "next/server";
import { timeline } from "@/lib/data";

export function GET() {
  return NextResponse.json(timeline);
}
