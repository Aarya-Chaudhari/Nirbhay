create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  preferred_language text not null default 'English' check (preferred_language in ('English', 'हिन्दी', 'मराठी')),
  avatar_url text,
  accessibility jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analysis_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  risk_category text not null check (risk_category in ('LOW', 'CAUTION', 'HIGH')),
  risk_score integer not null check (risk_score between 0 and 100),
  result jsonb not null,
  analysis_timestamp timestamptz not null default now()
);

create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  counterpart_name text not null,
  counterpart_identifier text not null,
  amount numeric(12, 2) not null check (amount > 0),
  direction text not null check (direction in ('incoming', 'outgoing')),
  transaction_type text not null,
  status text not null check (status in ('COMPLETED', 'CANCELLED', 'DRAFT')),
  risk_level text not null check (risk_level in ('LOW', 'CAUTION', 'HIGH')),
  analysis_id uuid references public.analysis_results(id),
  created_at timestamptz not null default now()
);

create table if not exists public.payment_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  state text not null check (state in ('DRAFT', 'DETAILS_ENTERED', 'DIRECTION_REVIEWED', 'RISK_ANALYSIS', 'USER_DECISION', 'COMPLETED', 'CANCELLED')),
  draft jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.trusted_contacts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  contact_value text not null,
  relationship text not null,
  invitation_status text not null check (invitation_status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.guardian_review_requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  guardian_id uuid not null references public.trusted_contacts(id) on delete cascade,
  transaction_id uuid references public.payment_transactions(id) on delete set null,
  status text not null check (status in ('pending', 'completed', 'cancelled')),
  decision text check (decision in ('approved', 'rejected')),
  shared_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_key text not null,
  completed boolean not null default false,
  quiz_score integer not null default 0 check (quiz_score between 0 and 100),
  updated_at timestamptz not null default now(),
  unique (user_id, module_key)
);

alter table public.profiles enable row level security;
alter table public.analysis_results enable row level security;
alter table public.payment_transactions enable row level security;
alter table public.payment_drafts enable row level security;
alter table public.trusted_contacts enable row level security;
alter table public.guardian_review_requests enable row level security;
alter table public.learning_progress enable row level security;

create policy "users own their profile" on public.profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "users own analyses" on public.analysis_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own transactions" on public.payment_transactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own drafts" on public.payment_drafts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users own contacts" on public.trusted_contacts for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "owners manage review requests" on public.guardian_review_requests for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "users own learning progress" on public.learning_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.handle_updated_at();

create trigger payment_drafts_updated_at
before update on public.payment_drafts
for each row execute function public.handle_updated_at();

create trigger learning_progress_updated_at
before update on public.learning_progress
for each row execute function public.handle_updated_at();

create or replace function public.create_profile_for_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'NIRBHAY User'),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.create_profile_for_auth_user();

create index if not exists payment_transactions_user_created_idx
  on public.payment_transactions (user_id, created_at desc);
create index if not exists payment_transactions_status_idx
  on public.payment_transactions (status);
create index if not exists payment_transactions_risk_idx
  on public.payment_transactions (risk_level);
create index if not exists trusted_contacts_owner_idx
  on public.trusted_contacts (owner_id);
create index if not exists guardian_requests_owner_idx
  on public.guardian_review_requests (owner_id, status);
create index if not exists guardian_requests_guardian_idx
  on public.guardian_review_requests (guardian_id);
create index if not exists learning_progress_user_idx
  on public.learning_progress (user_id);
