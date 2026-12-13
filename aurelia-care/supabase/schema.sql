-- Aurelia Care starter schema. Run in the Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  cycle_length smallint check (cycle_length between 20 and 45),
  cycle_start_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null,
  recommendations jsonb not null,
  created_at timestamptz not null default now()
);
create table if not exists public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  logged_at date not null default current_date,
  breakouts smallint check (breakouts between 1 and 5),
  energy smallint check (energy between 1 and 5),
  bloating smallint check (bloating between 1 and 5),
  mood text,
  habits jsonb not null default '[]'::jsonb,
  notes text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  unique(user_id, logged_at)
);
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  category text not null,
  body jsonb not null default '[]'::jsonb,
  published boolean not null default false,
  published_at timestamptz,
  reviewed_by text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists assessments_user_created_idx on public.assessments(user_id, created_at desc);
create index if not exists daily_logs_user_date_idx on public.daily_logs(user_id, logged_at desc);
create index if not exists articles_published_category_idx on public.articles(published, category);

alter table public.profiles enable row level security;
alter table public.assessments enable row level security;
alter table public.daily_logs enable row level security;
alter table public.articles enable row level security;

create policy "Users read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "Users create own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "Users update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create policy "Users read own assessments" on public.assessments for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own assessments" on public.assessments for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users remove own assessments" on public.assessments for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Users read own daily logs" on public.daily_logs for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add own daily logs" on public.daily_logs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update own daily logs" on public.daily_logs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users delete own daily logs" on public.daily_logs for delete to authenticated using ((select auth.uid()) = user_id);

create policy "Public can read published articles" on public.articles for select to anon, authenticated using (published = true);
-- No browser write policies for articles: authoring is an admin/server responsibility.

-- Create each profile at signup. Existing auth users can insert their own profile via policy above.
create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();
