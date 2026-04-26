"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchForm({
  initialQuery = "",
  compact = false,
}: {
  initialQuery?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`flex w-full items-center gap-2 rounded-lg border border-stone-200 bg-white p-2 shadow-[0_14px_42px_rgba(30,35,26,0.08)] ${
        compact ? "max-w-xl" : "max-w-3xl"
      }`}
    >
      <label htmlFor="tax-search" className="sr-only">
        Search tax codes
      </label>
      <Search className="ml-3 text-stone-400" size={20} aria-hidden="true" />
      <input
        id="tax-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search deductions, credits, compliance rules..."
        className="min-h-11 flex-1 bg-transparent px-2 text-base text-stone-950 outline-none placeholder:text-stone-400"
      />
      <button className="min-h-11 rounded-md bg-emerald-800 px-5 text-sm font-semibold text-white transition hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-700">
        Search
      </button>
    </form>
  );
}
