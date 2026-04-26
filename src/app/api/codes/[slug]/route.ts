import { NextResponse } from "next/server";
import { getCodeBySlug } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const code = await getCodeBySlug(slug);

  if (!code) {
    return NextResponse.json({ error: "Code not found." }, { status: 404 });
  }

  return NextResponse.json({ code });
}
