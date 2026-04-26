import { NextResponse } from "next/server";
import { getCodes } from "@/lib/data";

export async function GET() {
  const codes = await getCodes();
  return NextResponse.json({ codes });
}
