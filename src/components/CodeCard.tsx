import Link from "next/link";
import type { TaxCode } from "@/lib/types";

const riskStyles = {
  low: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  medium: "bg-amber-50 text-amber-800 ring-amber-200",
  high: "bg-rose-50 text-rose-800 ring-rose-200",
};

export function CodeCard({ code }: { code: TaxCode }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-[0_10px_30px_rgba(30,35,26,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(30,35,26,0.1)]">
      <header className="flex items-start justify-between gap-3 text-sm">
        <span className="font-medium text-emerald-800">{code.category}</span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${riskStyles[code.risk]}`}
        >
          {code.risk} risk
        </span>
      </header>
      <div className="mt-4 flex flex-1 flex-col gap-3">
        <h3 className="text-xl font-semibold leading-snug text-stone-950">
          {code.title}
        </h3>
        <p className="line-clamp-4 text-sm leading-6 text-stone-600">
          {code.definition}
        </p>
      </div>
      <footer className="mt-5 flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {code.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={`/codes/${code.slug}`}
          className="inline-flex items-center justify-center rounded-md bg-emerald-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
        >
          View code
        </Link>
      </footer>
    </article>
  );
}
