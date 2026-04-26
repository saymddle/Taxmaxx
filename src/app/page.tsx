import Link from "next/link";
import { ArrowRight, BookOpen, FolderClosed } from "lucide-react";
import { CodeCard } from "@/components/CodeCard";
import { FolderCard } from "@/components/FolderCard";
import { SearchForm } from "@/components/SearchForm";
import { getFolders, getTrendingCodes } from "@/lib/data";

export default async function Home() {
  const [trendingCodes, folders] = await Promise.all([
    getTrendingCodes(),
    getFolders(),
  ]);

  return (
    <main className="min-h-screen">
      <header className="border-b border-stone-200 bg-[#fbfaf6]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="rounded-md bg-emerald-800 p-2 text-white">
              <BookOpen size={20} aria-hidden="true" />
            </span>
            <span className="text-xl font-semibold tracking-tight">Tax Maxx</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-stone-700">
            <Link href="/search" className="hover:text-emerald-900">
              Browse
            </Link>
            <Link href="/folders" className="hover:text-emerald-900">
              Folders
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Tax knowledge library
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-stone-950 md:text-6xl">
            Find, structure, and save tax code concepts.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
            Tax Maxx helps researchers and advisors browse code summaries,
            compare related concepts, and organize useful entries without
            turning the library into a filing workflow.
          </p>
          <div className="mt-8">
            <SearchForm />
          </div>
        </div>

        <aside className="rounded-lg border border-stone-200 bg-white p-6 shadow-[0_18px_50px_rgba(30,35,26,0.1)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-800">Library pulse</p>
              <h2 className="mt-1 text-2xl font-semibold text-stone-950">
                Trending now
              </h2>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-900"
            >
              View all <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {trendingCodes.map((code) => (
              <Link
                key={code.slug}
                href={`/codes/${code.slug}`}
                className="block rounded-md border border-stone-100 bg-stone-50 px-4 py-3 transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <span className="text-xs font-semibold text-emerald-800">
                  {code.category}
                </span>
                <p className="mt-1 font-semibold text-stone-950">{code.title}</p>
              </Link>
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-emerald-800">Explore</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-stone-950">
              Featured code entries
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden items-center gap-1 text-sm font-semibold text-emerald-900 sm:inline-flex"
          >
            Search library <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {trendingCodes.map((code) => (
            <CodeCard key={code.slug} code={code} />
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-[#fbfaf6]">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <FolderClosed size={16} aria-hidden="true" />
                Folder preview
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-stone-950">
                Organize by research topic
              </h2>
            </div>
            <Link
              href="/folders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-900"
            >
              Manage folders <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {folders.slice(0, 2).map((folder) => (
              <FolderCard key={folder.id} folder={folder} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
