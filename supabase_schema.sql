-- Skema Supabase Tahap 2: Sinkronisasi Kode Keluarga Teman 1.000 Hari
create table if not exists public.teman_1000_hari_families (
  family_code text primary key,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.teman_1000_hari_families enable row level security;

drop policy if exists "teman_1000_hari_family_access" on public.teman_1000_hari_families;
create policy "teman_1000_hari_family_access"
  on public.teman_1000_hari_families
  for all
  using (true)
  with check (true);
