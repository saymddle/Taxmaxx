import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AddToFolderControls } from "@/components/FolderCodeControls";
import { CodeCard } from "@/components/CodeCard";
import { SaveButton } from "@/components/SaveButton";
import { SectionBlock } from "@/components/SectionBlock";
import { getCodeBySlug, getFolders, getRelatedCodes } from "@/lib/data";

export default async function CodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const code = await getCodeBySlug(slug);

  if (!code) {
    notFound();
  }

  const [relatedCodes, folders] = await Promise.all([
    getRelatedCodes(code.relatedSlugs),
    getFolders(),
  ]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <Link
        href="/search"
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to search
      </Link>

      <article className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="rounded-lg border border-stone-200 bg-white p-8 shadow-[0_18px_50px_rgba(30,35,26,0.08)]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800">
                {code.category}
              </span>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold capitalize text-stone-700">
                {code.risk} risk
              </span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-stone-950 md:text-5xl">
              {code.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">
              {code.definition}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {code.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {code.sections.map((section) => (
              <SectionBlock key={section.heading} section={section} />
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-stone-200 bg-[#fbfaf6] p-5 shadow-[0_10px_30px_rgba(30,35,26,0.05)]">
            <h2 className="text-lg font-semibold text-stone-950">Actions</h2>
            <div className="mt-4 flex flex-col gap-3">
              <SaveButton codeSlug={code.slug} initialSaved={code.saved} />
              <AddToFolderControls folders={folders} codeSlug={code.slug} />
            </div>
          </div>
          <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-[0_10px_30px_rgba(30,35,26,0.05)]">
            <h2 className="text-lg font-semibold text-stone-950">Related codes</h2>
            <div className="mt-4 space-y-3">
              {relatedCodes.length ? (
                relatedCodes.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/codes/${related.slug}`}
                    className="block rounded-md border border-stone-100 bg-stone-50 p-3 text-sm font-semibold text-stone-800 transition hover:border-emerald-200 hover:bg-emerald-50"
                  >
                    {related.title}
                  </Link>
                ))
              ) : (
                <p className="text-sm text-stone-600">No related codes yet.</p>
              )}
            </div>
          </div>
        </aside>
      </article>

      {relatedCodes.length ? (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-semibold text-stone-950">
            Continue reading
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedCodes.map((related) => (
              <CodeCard key={related.slug} code={related} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
