import Link from "next/link";
import { FolderClosed } from "lucide-react";
import type { Folder } from "@/lib/types";

export function FolderCard({ folder }: { folder: Folder }) {
  return (
    <Link
      href={`/folders/${folder.id}`}
      className="group block rounded-lg border border-stone-200 bg-white p-5 shadow-[0_10px_30px_rgba(30,35,26,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(30,35,26,0.1)]"
    >
      <div className="flex items-start gap-4">
        <span className="rounded-md bg-emerald-50 p-3 text-emerald-800 ring-1 ring-emerald-100">
          <FolderClosed size={20} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-stone-950 group-hover:text-emerald-900">
            {folder.name}
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            {folder.codeSlugs.length} {folder.codeSlugs.length === 1 ? "code" : "codes"}
          </p>
          {folder.description ? (
            <p className="mt-3 text-sm leading-6 text-stone-600">
              {folder.description}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
