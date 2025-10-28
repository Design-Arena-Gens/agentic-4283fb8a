import { NextResponse } from "next/server";
import { skillCategories } from "@/lib/data";

export function GET() {
  return NextResponse.json(skillCategories);
}
