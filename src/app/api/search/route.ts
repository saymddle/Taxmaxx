import { NextRequest, NextResponse } from "next/server";
import { searchCodes } from "@/lib/data";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const codes = await searchCodes(query);
  return NextResponse.json({ codes, query });
}
