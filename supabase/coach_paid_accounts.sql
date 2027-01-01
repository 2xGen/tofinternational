-- Extra velden voor betaalde TOF Coach accounts.
-- Plak dit in Supabase → SQL Editor → Run.
-- Veilig om opnieuw te draaien.

alter table public.coach_checkout_requests
  add column if not exists stripe_session_id text,
  add column if not exists paid_at timestamptz,
  add column if not exists payment_status text not null default 'pending',
  add column if not exists app_access text not null default 'wacht_op_registratie',
  add column if not exists app_access_updated_at timestamptz;

create unique index if not exists coach_checkout_requests_stripe_session_id_uidx
  on public.coach_checkout_requests (stripe_session_id)
  where stripe_session_id is not null;

create index if not exists coach_checkout_requests_payment_status_idx
  on public.coach_checkout_requests (payment_status);

create index if not exists coach_checkout_requests_app_access_idx
  on public.coach_checkout_requests (app_access);

-- Bestaande Stripe-sandboxbetalingen stonden al in deze tabel.
update public.coach_checkout_requests
set
  payment_status = 'paid',
  paid_at = coalesce(paid_at, created_at)
where payment_status = 'pending'
  and paid_at is null;
