create table public.results (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),

  session_id    uuid,

  villain_id    text not null,
  user_score    jsonb not null,

  answers       jsonb not null,
  algo_version  text not null default 'v1',

  locale        text default 'ko',
  ua            text
);

create index results_session_idx on public.results (session_id, created_at desc);
create index results_villain_idx on public.results (villain_id);

alter table public.results enable row level security;

create policy "public read by id"
  on public.results
  for select
  using (true);

create policy "public insert"
  on public.results
  for insert
  with check (true);

comment on table public.results is 'Villain test completion records. Anonymous; id is the shareable slug.';
comment on column public.results.session_id is 'Anonymous client-side id from localStorage. Lets users see their own history.';
comment on column public.results.user_score is 'Computed axis scores (and optional sub-traits). jsonb to allow schema-free extension.';
comment on column public.results.answers is 'Original answers [{q, c}, ...] for re-computation under new algorithms.';
comment on column public.results.algo_version is 'Algorithm version used when this row was computed.';
