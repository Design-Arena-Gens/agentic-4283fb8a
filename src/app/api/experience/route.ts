import { NextResponse } from "next/server";
import { experiences } from "@/lib/data";

export function GET() {
  return NextResponse.json(experiences);
}
