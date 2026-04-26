"use client";

import { Bookmark } from "lucide-react";
import { useState } from "react";

export function SaveButton({
  codeSlug,
  initialSaved = false,
}: {
  codeSlug: string;
  initialSaved?: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [pending, setPending] = useState(false);

  async function toggle() {
    setPending(true);
    const response = await fetch("/api/saved/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codeSlug }),
    });

    if (response.ok) {
      const result = (await response.json()) as { saved: boolean };
      setSaved(result.saved);
    }
    setPending(false);
  }

  return (
    <button
      onClick={toggle}
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-emerald-800 px-4 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Bookmark
        size={17}
        className={saved ? "fill-emerald-800 text-emerald-800" : ""}
        aria-hidden="true"
      />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
