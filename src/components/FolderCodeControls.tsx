"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Folder } from "@/lib/types";

export function AddToFolderControls({
  folders,
  codeSlug,
}: {
  folders: Folder[];
  codeSlug: string;
}) {
  const router = useRouter();
  const [folderId, setFolderId] = useState(folders[0]?.id ?? "");
  const [pending, setPending] = useState(false);

  async function addCode() {
    if (!folderId) return;

    setPending(true);
    await fetch("/api/folders/add-code", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folderId, codeSlug }),
    });
    setPending(false);
    router.refresh();
  }

  if (!folders.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-stone-200 bg-white p-4 shadow-[0_10px_30px_rgba(30,35,26,0.05)] sm:flex-row">
      <label htmlFor="folder-select" className="sr-only">
        Choose folder
      </label>
      <select
        id="folder-select"
        value={folderId}
        onChange={(event) => setFolderId(event.target.value)}
        className="min-h-11 flex-1 rounded-md border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none focus:ring-2 focus:ring-emerald-700"
      >
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>
      <button
        onClick={addCode}
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-emerald-800 px-4 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Plus size={16} aria-hidden="true" />
        Add to folder
      </button>
    </div>
  );
}

export function RemoveFromFolderButton({
  folderId,
  codeSlug,
}: {
  folderId: string;
  codeSlug: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function removeCode() {
    setPending(true);
    await fetch("/api/folders/remove-code", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folderId, codeSlug }),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <button
      onClick={removeCode}
      disabled={pending}
      className="inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-200 px-3 text-sm font-semibold text-stone-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Trash2 size={15} aria-hidden="true" />
      Remove
    </button>
  );
}
