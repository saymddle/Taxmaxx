import { NextRequest, NextResponse } from "next/server";
import { removeCodeFromFolder } from "@/lib/data";

export async function DELETE(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      folderId?: string;
      codeSlug?: string;
    };

    if (!body.folderId || !body.codeSlug) {
      return NextResponse.json(
        { error: "folderId and codeSlug are required." },
        { status: 400 },
      );
    }

    const result = await removeCodeFromFolder(body.folderId, body.codeSlug);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to remove code." },
      { status: 400 },
    );
  }
}
