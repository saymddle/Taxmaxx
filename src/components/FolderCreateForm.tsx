"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function FolderCreateForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    const response = await fetch("/api/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    if (response.ok) {
      setName("");
      router.refresh();
    }
    setIsSubmitting(false);
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md gap-2">
      <label htmlFor="folder-name" className="sr-only">
        Folder name
      </label>
      <input
        id="folder-name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="New folder name"
        className="min-h-11 flex-1 rounded-md border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none focus:ring-2 focus:ring-emerald-700"
      />
      <button
        disabled={isSubmitting}
        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-emerald-800 px-4 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Plus size={16} aria-hidden="true" />
        Create
      </button>
    </form>
  );
}
