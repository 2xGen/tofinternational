-- Coach license checkout requests.
-- Run in Supabase → SQL Editor.
-- Existing projects should also run supabase/coach_paid_accounts.sql.

create table if not exists public.coach_checkout_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  consent boolean not null default false,
  product text not null default 'TOF Coach',
  price_label text not null default '$120/year',
  stripe_session_id text,
  paid_at timestamptz,
  payment_status text not null default 'pending',
  app_access text not null default 'wacht_op_registratie',
  app_access_updated_at timestamptz,
  constraint coach_checkout_requests_consent_check check (consent)
);

create index if not exists coach_checkout_requests_created_at_idx
  on public.coach_checkout_requests (created_at desc);

create index if not exists coach_checkout_requests_email_idx
  on public.coach_checkout_requests (email);

alter table public.coach_checkout_requests enable row level security;

revoke all on table public.coach_checkout_requests from anon, authenticated;

alter table public.interest_registrations
  add column if not exists phone text;
