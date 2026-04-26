import Link from "next/link";
import { FolderCard } from "@/components/FolderCard";
import { FolderCreateForm } from "@/components/FolderCreateForm";
import { getFolders } from "@/lib/data";

export default async function FoldersPage() {
  const folders = await getFolders();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm font-semibold text-emerald-900">
          Tax Maxx
        </Link>
        <Link href="/search" className="text-sm font-semibold text-stone-700">
          Browse codes
        </Link>
      </div>

      <section className="grid gap-8 py-12 lg:grid-cols-[1fr_420px] lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-800">
            Folders
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-950">
            Organize saved tax research
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-stone-600">
            Create folders for client questions, planning topics, or internal
            reference sets. Duplicate code entries are prevented per folder.
          </p>
        </div>
        <FolderCreateForm />
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {folders.map((folder) => (
          <FolderCard key={folder.id} folder={folder} />
        ))}
      </section>
    </main>
  );
}
