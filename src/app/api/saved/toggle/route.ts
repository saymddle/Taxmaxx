import { NextRequest, NextResponse } from "next/server";
import { toggleSavedCode } from "@/lib/data";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { codeSlug?: string };

    if (!body.codeSlug) {
      return NextResponse.json({ error: "codeSlug is required." }, { status: 400 });
    }

    const result = await toggleSavedCode(body.codeSlug);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to toggle saved code." },
      { status: 400 },
    );
  }
}
