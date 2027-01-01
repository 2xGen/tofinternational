-- TOF Sports intern CRM, facturen, voorraad en bestaande website-tabellen.
-- Plak dit bestand in Supabase → SQL Editor → Run.
-- Veilig om opnieuw te draaien: tabellen, indexes en seed-rijen worden overgeslagen als ze al bestaan.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Website: interest form + webshop orders
-- ---------------------------------------------------------------------------

create table if not exists public.interest_registrations (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  country text not null,
  role text not null,
  consent boolean not null default false,
  organisation text,
  message text,
  interest text,
  constraint interest_registrations_consent_check check (consent)
);

create index if not exists interest_registrations_created_at_idx
  on public.interest_registrations (created_at desc);

alter table public.interest_registrations
  add column if not exists organisation text,
  add column if not exists message text,
  add column if not exists interest text,
  add column if not exists phone text;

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

alter table public.coach_checkout_requests
  add column if not exists stripe_session_id text,
  add column if not exists paid_at timestamptz,
  add column if not exists payment_status text not null default 'pending',
  add column if not exists app_access text not null default 'wacht_op_registratie',
  add column if not exists app_access_updated_at timestamptz;

create index if not exists coach_checkout_requests_created_at_idx
  on public.coach_checkout_requests (created_at desc);

create index if not exists coach_checkout_requests_email_idx
  on public.coach_checkout_requests (email);

create unique index if not exists coach_checkout_requests_stripe_session_id_uidx
  on public.coach_checkout_requests (stripe_session_id)
  where stripe_session_id is not null;

create index if not exists coach_checkout_requests_payment_status_idx
  on public.coach_checkout_requests (payment_status);

create index if not exists coach_checkout_requests_app_access_idx
  on public.coach_checkout_requests (app_access);

create table if not exists public.webshop_orders (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  order_number text not null unique,
  order_date text,
  customer_name text,
  customer_email text,
  customer_phone text,
  customer_street text,
  customer_house_number text,
  customer_postcode text,
  customer_city text,
  customer_club text,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10,2) not null default 0,
  btw numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  include_whiteboard boolean not null default false
);

create index if not exists webshop_orders_created_at_idx
  on public.webshop_orders (created_at desc);

create index if not exists webshop_orders_customer_email_idx
  on public.webshop_orders (customer_email);

-- ---------------------------------------------------------------------------
-- CRM
-- ---------------------------------------------------------------------------

create table if not exists public.crm_team_members (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.crm_users (
  id text primary key,
  naam text not null,
  email text not null default '',
  telefoon text not null default '',
  organisatie text not null default '',
  type text not null default 'coach',
  status text not null default 'nieuw_geen_contact',
  eigenaar text references public.crm_team_members (id),
  trial_ends_at date,
  last_email_subject text not null default '',
  waiting_days integer not null default 0,
  notities text not null default '',
  aangemaakt_op date not null default current_date,
  nieuw boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint crm_users_type_check check (type in ('coach', 'club', 'federatie', 'overig')),
  constraint crm_users_status_check check (
    status in (
      'nieuw_geen_contact',
      'proefperiode',
      'email_wacht',
      'follow_up',
      'in_gesprek',
      'klant',
      'geen_interesse'
    )
  )
);

create index if not exists crm_users_status_idx on public.crm_users (status);
create index if not exists crm_users_eigenaar_idx on public.crm_users (eigenaar);
create index if not exists crm_users_email_idx on public.crm_users (email);

create table if not exists public.crm_tasks (
  id text primary key,
  titel text not null,
  datum date not null default current_date,
  eigenaar text references public.crm_team_members (id),
  user_id text references public.crm_users (id) on delete set null,
  klaar boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists crm_tasks_datum_idx on public.crm_tasks (datum);
create index if not exists crm_tasks_eigenaar_idx on public.crm_tasks (eigenaar);
create index if not exists crm_tasks_user_id_idx on public.crm_tasks (user_id);

create table if not exists public.crm_reminders (
  id text primary key,
  titel text not null,
  datum date not null default current_date,
  eigenaar text references public.crm_team_members (id),
  user_id text references public.crm_users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists crm_reminders_datum_idx on public.crm_reminders (datum);
create index if not exists crm_reminders_eigenaar_idx on public.crm_reminders (eigenaar);

-- ---------------------------------------------------------------------------
-- Facturen
-- ---------------------------------------------------------------------------

create table if not exists public.crm_invoices (
  id text primary key,
  factuurnummer text not null unique,
  factuurdatum date not null default current_date,
  vervaldatum date,
  klantnummer text not null default '',
  tav text not null default '',
  adres text not null default '',
  postcode_plaats text not null default '',
  land text not null default 'Nederland',
  btw_nummer text not null default '',
  btw_modus text not null default 'nl',
  status text not null default 'openstaand',
  aangemaakt_op date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint crm_invoices_btw_modus_check check (btw_modus in ('nl', 'verlegd')),
  constraint crm_invoices_status_check check (status in ('openstaand', 'betaald'))
);

create index if not exists crm_invoices_status_idx on public.crm_invoices (status);
create index if not exists crm_invoices_factuurdatum_idx on public.crm_invoices (factuurdatum desc);
create index if not exists crm_invoices_klantnummer_idx on public.crm_invoices (klantnummer);

create table if not exists public.crm_invoice_lines (
  id text primary key default gen_random_uuid()::text,
  invoice_id text not null references public.crm_invoices (id) on delete cascade,
  product_id text not null default 'custom',
  omschrijving text not null default '',
  aantal numeric(10,2) not null default 1,
  prijs numeric(10,2) not null default 0,
  btw numeric(5,2) not null default 21,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists crm_invoice_lines_invoice_id_idx
  on public.crm_invoice_lines (invoice_id, sort_order);

create table if not exists public.crm_invoice_products (
  id text primary key,
  naam text not null,
  prijs numeric(10,2) not null default 0,
  btw numeric(5,2) not null default 21
);

-- ---------------------------------------------------------------------------
-- Voorraad / bestellingen / materiaalkosten
-- ---------------------------------------------------------------------------

create table if not exists public.admin_products (
  id text primary key,
  naam text not null,
  categorie text not null default 'Overig',
  eenheid text not null default 'Per stuk',
  inkoop_ex numeric(10,4) not null default 0,
  verzending_ex numeric(10,2) not null default 0,
  opmerking text not null default '',
  builtin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists admin_products_categorie_idx on public.admin_products (categorie);

create table if not exists public.admin_stock (
  product_id text primary key references public.admin_products (id) on delete cascade,
  quantity numeric(12,2) not null default 0,
  updated_at timestamptz not null default now(),
  constraint admin_stock_quantity_check check (quantity >= 0)
);

create table if not exists public.admin_stock_movements (
  id text primary key,
  datum date not null default current_date,
  item_id text not null references public.admin_products (id) on delete cascade,
  delta numeric(12,2) not null,
  reden text not null default '',
  door text not null default 'systeem',
  created_at timestamptz not null default now()
);

create index if not exists admin_stock_movements_item_id_idx
  on public.admin_stock_movements (item_id, created_at desc);

create table if not exists public.admin_orders (
  id text primary key,
  bestelnummer text not null unique,
  besteldatum date not null default current_date,
  klantnaam text not null default '',
  club text not null default '',
  email text not null default '',
  telefoon text not null default '',
  adres text not null default '',
  trainer text not null default '',
  telefoon_trainer text not null default '',
  sport text not null default 'Padel',
  aantal integer not null default 1,
  pakket text not null default 'Compleet',
  tennis_pakket text not null default '',
  padel_pakket text not null default '',
  jeugdgroep text not null default 'Tot 50 jeugdspelers',
  formats jsonb not null default '[]'::jsonb,
  extras text not null default '',
  magneetbuttons text not null default '',
  subtotaal numeric(10,2) not null default 0,
  betaalstatus text not null default 'Openstaand',
  leverstatus text not null default 'Nog te leveren',
  kennissessies text not null default 'Nog te plannen',
  verloopdatum date,
  opmerkingen text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint admin_orders_sport_check check (sport in ('Padel', 'Tennis', 'Padel & Tennis')),
  constraint admin_orders_betaalstatus_check check (
    betaalstatus in ('Openstaand', 'Factuur verstuurd', 'Betaald', 'Geannuleerd')
  ),
  constraint admin_orders_leverstatus_check check (
    leverstatus in ('Nog te leveren', 'In behandeling', 'Geleverd')
  ),
  constraint admin_orders_kennissessies_check check (
    kennissessies in ('Nog te plannen', 'Gepland', 'Afgerond')
  )
);

create index if not exists admin_orders_besteldatum_idx on public.admin_orders (besteldatum desc);
create index if not exists admin_orders_betaalstatus_idx on public.admin_orders (betaalstatus);
create index if not exists admin_orders_club_idx on public.admin_orders (club);

create table if not exists public.admin_company (
  id text primary key default 'tof',
  name text not null,
  address text not null default '',
  postcode text not null default '',
  city text not null default '',
  phone text not null default '',
  email text not null default '',
  kvk text not null default '',
  btw text not null default '',
  iban text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- updated_at helper
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'crm_users',
    'crm_tasks',
    'crm_reminders',
    'crm_invoices',
    'admin_products',
    'admin_orders'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', tbl);
    execute format(
      'create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      tbl
    );
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Seed: team, invoice products, stock products, company
-- ---------------------------------------------------------------------------

insert into public.crm_team_members (id, name) values
  ('remco', 'Remco'),
  ('stefan', 'Stefan'),
  ('matthijs', 'Matthijs')
on conflict (id) do update set name = excluded.name;

insert into public.crm_invoice_products (id, naam, prijs, btw) values
  ('coach', 'TOF Coach — jaarabonnement', 120, 21),
  ('club', 'TOF Club — organisatielicentie', 0, 21),
  ('federatie', 'TOF Federation — strategisch partnerschap', 0, 21),
  ('workshop', 'Implementatieworkshop', 750, 21),
  ('custom', 'Overig / handmatig', 0, 21)
on conflict (id) do update
set naam = excluded.naam, prijs = excluded.prijs, btw = excluded.btw;

insert into public.admin_products (id, naam, categorie, eenheid, inkoop_ex, verzending_ex, opmerking, builtin) values
  ('wit38', 'Wit 38mm', 'Magneten', 'Per stuk', 0.588, 0, 'MAUL Solid Wit 38 mm (art. 10177121) — €5,88 per 10 st.', true),
  ('rood32', 'Rood 32mm', 'Magneten', 'Per stuk', 0.281, 0, 'MAUL Solid 32 mm — €2,81 per 10 st.', true),
  ('blauw32', 'Blauw 32mm', 'Magneten', 'Per stuk', 0.281, 0, 'MAUL Solid 32 mm — €2,81 per 10 st.', true),
  ('wit32', 'Wit 32mm', 'Magneten', 'Per stuk', 0.281, 0, 'MAUL Solid 32 mm — €2,81 per 10 st.', true),
  ('groen32', 'Groen 32mm', 'Magneten', 'Per stuk', 0.281, 0, 'MAUL Solid 32 mm — €2,81 per 10 st.', true),
  ('geel32', 'Geel 32mm', 'Magneten', 'Per stuk', 0.281, 0, 'MAUL Solid 32 mm — €2,81 per 10 st.', true),
  ('poster:padel-scoreboard', 'Poster · TOF Scoreboard · Padel', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:padel-swirl', 'Poster · DE SWIRL · Padel', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:padel-piramide', 'Poster · PADEL PIRAMIDE (t/m 36) · Padel', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:uno-dos-tres-cuatro', 'Poster · UNO DOS TRES CUATRO · Padel', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:unlock-the-code', 'Poster · UNLOCK THE CODE · Padel', 'Format', 'Per stuk', 17.60, 0, 'Magneetposter PVC-vrij 0.3 mm, 60×90 cm, Full color digitaal', true),
  ('poster:padel-club-clash', 'Poster · PADEL CLUP CLASH (t/m 36) · Padel', 'Format', 'Per stuk', 17.10, 0, 'Controleer: factuur toont 5 platen (4× €17,10 [59×89 cm] en 1× €17,60 [60×90 cm])', true),
  ('poster:scoreboard', 'Poster · TOF Scoreboard · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:swirl', 'Poster · DE SWIRL · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:piramide', 'Poster · TENNIS PIRAMIDE (t/m 36) · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:4opeenrij', 'Poster · 4 OP EEN RIJ · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:kraak-de-code', 'Poster · KRAAK DE CODE · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('poster:davis', 'Poster · DAVIS CLUP · Tennis', 'Format', 'Per stuk', 17.10, 0, 'Magneetposter PVC-vrij 0.3 mm, 59×89 cm, Full color digitaal', true),
  ('whiteboard', 'Whiteboard 90×60 cm', 'Bord', 'Per stuk', 38.43, 4.12, 'Stagecaptain WBB-9060 (art. 00092192) — Verzendkosten: €4,99 incl. BTW', true),
  ('stiften-water', 'Stiften watervast', 'Accessoires', 'Per set', 0, 0, '', true),
  ('stiften-white', 'Whiteboardstiften', 'Accessoires', 'Per set', 0, 0, '', true)
on conflict (id) do update
set
  naam = excluded.naam,
  categorie = excluded.categorie,
  eenheid = excluded.eenheid,
  inkoop_ex = excluded.inkoop_ex,
  verzending_ex = excluded.verzending_ex,
  opmerking = excluded.opmerking,
  builtin = excluded.builtin;

insert into public.admin_stock (product_id, quantity)
select id, case when id = 'blauw32' then 38 else 0 end
from public.admin_products
on conflict (product_id) do nothing;

insert into public.admin_stock_movements (id, datum, item_id, delta, reden, door)
values ('mov-seed-blauw', '2026-12-10', 'blauw32', 38, 'Beginvoorraad uit Excel', 'systeem')
on conflict (id) do nothing;

insert into public.admin_company (id, name, address, postcode, city, phone, email, kvk, btw, iban)
values (
  'tof',
  'TOFSports B.V.',
  'M. van Nispenstraat 16',
  '3201 KC',
  'Spijkenisse',
  '+31 6 13 25 25 59',
  'info@tofsports.nl',
  '42245814',
  'NL870379434B01',
  'NL02BUNQ2223949584'
)
on conflict (id) do update
set
  name = excluded.name,
  address = excluded.address,
  postcode = excluded.postcode,
  city = excluded.city,
  phone = excluded.phone,
  email = excluded.email,
  kvk = excluded.kvk,
  btw = excluded.btw,
  iban = excluded.iban,
  updated_at = now();

-- ---------------------------------------------------------------------------
-- Lock tables down: only the server secret key can read/write
-- ---------------------------------------------------------------------------

alter table public.interest_registrations enable row level security;
alter table public.coach_checkout_requests enable row level security;
alter table public.webshop_orders enable row level security;
alter table public.crm_team_members enable row level security;
alter table public.crm_users enable row level security;
alter table public.crm_tasks enable row level security;
alter table public.crm_reminders enable row level security;
alter table public.crm_invoices enable row level security;
alter table public.crm_invoice_lines enable row level security;
alter table public.crm_invoice_products enable row level security;
alter table public.admin_products enable row level security;
alter table public.admin_stock enable row level security;
alter table public.admin_stock_movements enable row level security;
alter table public.admin_orders enable row level security;
alter table public.admin_company enable row level security;

revoke all on table public.interest_registrations from anon, authenticated;
revoke all on table public.coach_checkout_requests from anon, authenticated;
revoke all on table public.webshop_orders from anon, authenticated;
revoke all on table public.crm_team_members from anon, authenticated;
revoke all on table public.crm_users from anon, authenticated;
revoke all on table public.crm_tasks from anon, authenticated;
revoke all on table public.crm_reminders from anon, authenticated;
revoke all on table public.crm_invoices from anon, authenticated;
revoke all on table public.crm_invoice_lines from anon, authenticated;
revoke all on table public.crm_invoice_products from anon, authenticated;
revoke all on table public.admin_products from anon, authenticated;
revoke all on table public.admin_stock from anon, authenticated;
revoke all on table public.admin_stock_movements from anon, authenticated;
revoke all on table public.admin_orders from anon, authenticated;
revoke all on table public.admin_company from anon, authenticated;
