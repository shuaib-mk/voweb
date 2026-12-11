create table if not exists public.sites (
  slug text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{2,59}$'),
  owner_token_hash text not null,
  project jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.rsvps (
  id bigint generated always as identity primary key,
  site_slug text not null references public.sites(slug) on delete cascade,
  name text not null,
  email text not null,
  attendance text not null check (attendance in ('yes','no')),
  guests integer not null check (guests between 1 and 10),
  dietary text not null default '',
  created timestamptz not null default now()
);
create index if not exists rsvps_site_created on public.rsvps(site_slug, created desc);
alter table public.sites enable row level security;
alter table public.rsvps enable row level security;
revoke all on public.sites, public.rsvps from anon, authenticated;
-- Access is only through Vercel server functions using the service role key.
