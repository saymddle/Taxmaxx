-- Make category and risk optional (payload doesn't supply them)
alter table public.codes
  alter column category drop not null,
  alter column risk drop not null;

-- Add all fields present in the ingest payload
alter table public.codes
  add column if not exists why_it_exists text,
  add column if not exists scene text,
  add column if not exists rule_type text,
  add column if not exists qualification_rules text[] not null default '{}',
  add column if not exists irc_reference text,
  add column if not exists irs_source text,
  add column if not exists source_section text,
  add column if not exists qualifies text[] not null default '{}',
  add column if not exists not_qualifies text[] not null default '{}',
  add column if not exists mistakes text[] not null default '{}',
  add column if not exists why_missed text,
  add column if not exists when_to_use text,
  add column if not exists scenario text,
  add column if not exists scenario_explanation text[] not null default '{}',
  add column if not exists matched_rules text[] not null default '{}';

-- Allow inserts from the service role (ingest pipeline)
create policy if not exists "Codes are insertable by service role"
on public.codes for insert
with check (true);
