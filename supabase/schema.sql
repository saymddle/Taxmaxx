create table if not exists public.codes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null,
  risk text not null check (risk in ('low', 'medium', 'high')),
  title text not null,
  definition text not null,
  tags text[] not null default '{}',
  sections jsonb not null default '[]'::jsonb,
  related_slugs text[] not null default '{}',
  trending boolean not null default false,
  saved boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.folders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.folder_codes (
  folder_id uuid not null references public.folders(id) on delete cascade,
  code_slug text not null references public.codes(slug) on delete cascade,
  user_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (folder_id, code_slug)
);

create table if not exists public.saved_codes (
  user_id uuid not null,
  code_slug text not null references public.codes(slug) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, code_slug)
);

alter table public.codes enable row level security;
alter table public.folders enable row level security;
alter table public.folder_codes enable row level security;
alter table public.saved_codes enable row level security;

create policy "Codes are readable"
on public.codes for select
using (true);

create policy "Demo folders are readable"
on public.folders for select
using (true);

create policy "Demo folders are writable"
on public.folders for insert
with check (true);

create policy "Folder codes are readable"
on public.folder_codes for select
using (true);

create policy "Folder codes are writable"
on public.folder_codes for insert
with check (true);

create policy "Folder codes are removable"
on public.folder_codes for delete
using (true);

create policy "Saved codes are readable"
on public.saved_codes for select
using (true);

create policy "Saved codes are writable"
on public.saved_codes for insert
with check (true);

create policy "Saved codes are removable"
on public.saved_codes for delete
using (true);
