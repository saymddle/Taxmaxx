import { getSupabaseClient, isSupabaseConfigured } from "./supabaseClient";
import { folders as seededFolders, taxCodes } from "./mockData";
import type { Folder, FolderWithCodes, TaxCode } from "./types";

const DEMO_USER_ID = "00000000-0000-4000-8000-000000000001";

let memoryFolders: Folder[] = seededFolders.map((folder) => ({ ...folder }));
const savedSlugs = new Set(taxCodes.filter((code) => code.saved).map((code) => code.slug));

type SupabaseCodeRow = Omit<TaxCode, "relatedSlugs"> & {
  related_slugs?: string[];
};

type SupabaseFolderRow = {
  id: string;
  name: string;
  description?: string | null;
  created_at: string;
  folder_codes?: { code_slug: string }[];
};

function normalizeCode(row: SupabaseCodeRow): TaxCode {
  return {
    ...row,
    relatedSlugs: row.related_slugs ?? [],
    saved: row.saved ?? false,
  };
}

function normalizeFolder(row: SupabaseFolderRow): Folder {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? undefined,
    createdAt: row.created_at,
    codeSlugs: row.folder_codes?.map((entry) => entry.code_slug) ?? [],
  };
}

function codeMatchesQuery(code: TaxCode, query: string) {
  const value = query.trim().toLowerCase();
  if (!value) return true;

  return [
    code.title,
    code.definition,
    code.category,
    code.tags.join(" "),
    code.sections.map((section) => `${section.heading} ${section.body}`).join(" "),
  ]
    .join(" ")
    .toLowerCase()
    .includes(value);
}

export async function getCodes() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase.from("codes").select("*").order("title");
    if (!error && data) {
      return (data as SupabaseCodeRow[]).map(normalizeCode);
    }
  }

  return taxCodes;
}

export async function getTrendingCodes() {
  const codes = await getCodes();
  return codes.filter((code) => code.trending).slice(0, 4);
}

export async function getCodeBySlug(slug: string) {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("codes")
      .select("*")
      .eq("slug", slug)
      .single();

    if (!error && data) {
      return normalizeCode(data as SupabaseCodeRow);
    }
  }

  return taxCodes.find((code) => code.slug === slug) ?? null;
}

export async function searchCodes(query: string) {
  const supabase = getSupabaseClient();
  const trimmed = query.trim();

  if (supabase && trimmed) {
    const { data, error } = await supabase
      .from("codes")
      .select("*")
      .or(
        `title.ilike.%${trimmed}%,definition.ilike.%${trimmed}%,category.ilike.%${trimmed}%`,
      )
      .order("title");

    if (!error && data) {
      return (data as SupabaseCodeRow[]).map(normalizeCode);
    }
  }

  return taxCodes.filter((code) => codeMatchesQuery(code, trimmed));
}

export async function getFolders() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("folders")
      .select("id, name, description, created_at, folder_codes(code_slug)")
      .eq("user_id", DEMO_USER_ID)
      .order("created_at", { ascending: false });

    if (!error && data) {
      return (data as SupabaseFolderRow[]).map(normalizeFolder);
    }
  }

  return memoryFolders;
}

export async function getFolderById(id: string): Promise<FolderWithCodes | null> {
  const [folders, codes] = await Promise.all([getFolders(), getCodes()]);
  const folder = folders.find((item) => item.id === id);

  if (!folder) {
    return null;
  }

  return {
    ...folder,
    codes: folder.codeSlugs
      .map((slug) => codes.find((code) => code.slug === slug))
      .filter((code): code is TaxCode => Boolean(code)),
  };
}

export async function getRelatedCodes(slugs: string[]) {
  const codes = await getCodes();
  return slugs
    .map((slug) => codes.find((code) => code.slug === slug))
    .filter((code): code is TaxCode => Boolean(code));
}

export async function createFolder(name: string) {
  const cleanName = name.trim();
  if (!cleanName) {
    throw new Error("Folder name is required.");
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("folders")
      .insert({
        name: cleanName,
        user_id: DEMO_USER_ID,
      })
      .select("id, name, description, created_at")
      .single();

    if (error) throw error;
    return normalizeFolder({ ...(data as SupabaseFolderRow), folder_codes: [] });
  }

  const folder: Folder = {
    id: `folder-${crypto.randomUUID()}`,
    name: cleanName,
    codeSlugs: [],
    createdAt: new Date().toISOString(),
  };
  memoryFolders = [folder, ...memoryFolders];
  return folder;
}

export async function addCodeToFolder(folderId: string, codeSlug: string) {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from("folder_codes").upsert(
      {
        folder_id: folderId,
        code_slug: codeSlug,
        user_id: DEMO_USER_ID,
      },
      { onConflict: "folder_id,code_slug" },
    );

    if (error) throw error;
    return { folderId, codeSlug };
  }

  memoryFolders = memoryFolders.map((folder) =>
    folder.id === folderId && !folder.codeSlugs.includes(codeSlug)
      ? { ...folder, codeSlugs: [...folder.codeSlugs, codeSlug] }
      : folder,
  );

  return { folderId, codeSlug };
}

export async function removeCodeFromFolder(folderId: string, codeSlug: string) {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase
      .from("folder_codes")
      .delete()
      .eq("folder_id", folderId)
      .eq("code_slug", codeSlug);

    if (error) throw error;
    return { folderId, codeSlug };
  }

  memoryFolders = memoryFolders.map((folder) =>
    folder.id === folderId
      ? { ...folder, codeSlugs: folder.codeSlugs.filter((slug) => slug !== codeSlug) }
      : folder,
  );

  return { folderId, codeSlug };
}

export async function toggleSavedCode(codeSlug: string) {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    if (supabase) {
      const { data: existing } = await supabase
        .from("saved_codes")
        .select("code_slug")
        .eq("user_id", DEMO_USER_ID)
        .eq("code_slug", codeSlug)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("saved_codes")
          .delete()
          .eq("user_id", DEMO_USER_ID)
          .eq("code_slug", codeSlug);
        if (error) throw error;
        return { codeSlug, saved: false };
      }

      const { error } = await supabase.from("saved_codes").insert({
        user_id: DEMO_USER_ID,
        code_slug: codeSlug,
      });
      if (error) throw error;
      return { codeSlug, saved: true };
    }
  }

  if (savedSlugs.has(codeSlug)) {
    savedSlugs.delete(codeSlug);
    return { codeSlug, saved: false };
  }

  savedSlugs.add(codeSlug);
  return { codeSlug, saved: true };
}
