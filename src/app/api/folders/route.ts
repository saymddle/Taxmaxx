import { NextRequest, NextResponse } from "next/server";
import { createFolder, getFolders } from "@/lib/data";

export async function GET() {
  const folders = await getFolders();
  return NextResponse.json({ folders });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { name?: string };
    const folder = await createFolder(body.name ?? "");
    return NextResponse.json({ folder }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create folder." },
      { status: 400 },
    );
  }
}
