import Link from "next/link";
import { CodeCard } from "@/components/CodeCard";
import { SearchForm } from "@/components/SearchForm";
import { searchCodes } from "@/lib/data";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = await searchCodes(q);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-emerald-900">
          Tax Maxx
        </Link>
        <Link href="/folders" className="text-sm font-semibold text-stone-700">
          Folders
        </Link>
      </div>

      <section className="py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800">
          Search
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950">
          Browse tax codes
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-stone-600">
          Search by title, category, tag, or plain-English definition.
        </p>
        <div className="mt-7">
          <SearchForm initialQuery={q} compact />
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-stone-950">
            {q ? `Results for "${q}"` : "All codes"}
          </h2>
          <p className="text-sm text-stone-600">
            {results.length} {results.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        {results.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.map((code) => (
              <CodeCard key={code.slug} code={code} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-stone-200 bg-white p-8 text-stone-600 shadow-[0_10px_30px_rgba(30,35,26,0.05)]">
            No matching codes found.
          </div>
        )}
      </section>
    </main>
  );
}
