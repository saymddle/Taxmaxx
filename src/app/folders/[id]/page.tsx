import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CodeCard } from "@/components/CodeCard";
import { RemoveFromFolderButton } from "@/components/FolderCodeControls";
import { getFolderById } from "@/lib/data";

export default async function FolderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const folder = await getFolderById(id);

  if (!folder) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <Link
        href="/folders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to folders
      </Link>

      <section className="py-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800">
          Folder
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950">
          {folder.name}
        </h1>
        <p className="mt-3 text-stone-600">
          {folder.codes.length} {folder.codes.length === 1 ? "code" : "codes"} in
          this folder
        </p>
      </section>

      {folder.codes.length ? (
        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {folder.codes.map((code) => (
            <div key={code.slug} className="space-y-3">
              <CodeCard code={code} />
              <RemoveFromFolderButton folderId={folder.id} codeSlug={code.slug} />
            </div>
          ))}
        </section>
      ) : (
        <section className="rounded-lg border border-stone-200 bg-white p-8 text-stone-600 shadow-[0_10px_30px_rgba(30,35,26,0.05)]">
          This folder is empty. Open a code entry and add it here.
        </section>
      )}
    </main>
  );
}
