# Supabase setup

Project: Tof International  
URL: `https://fgovudryivdnfwcpeopx.supabase.co`

## Keys

The app needs:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

No database password or JWT secret is required for the website.

Keep the secret key in `.env` / `.env.local` and in Vercel. Never expose it in client code.

## 1) Create the tables

Open Supabase → SQL Editor, paste `supabase/admin_schema.sql`, and run it.

That file creates:

- `interest_registrations`, `coach_checkout_requests` and `webshop_orders`
- CRM: `crm_team_members`, `crm_users`, `crm_tasks`, `crm_reminders`
- Facturen: `crm_invoices`, `crm_invoice_lines`, `crm_invoice_products`
- Admin/voorraad: `admin_products`, `admin_stock`, `admin_stock_movements`, `admin_orders`, `admin_company`

Row Level Security is on. The public key has no table access.

## 2) Existing website routes

- `POST /api/register-interest` writes to `interest_registrations`
- `POST /api/coach-checkout` writes to `coach_checkout_requests`
- Stripe checkout confirmation writes paid accounts to `coach_checkout_requests`
- `GET/PATCH /api/admin-crm/paid-accounts` lists paid accounts for the intern CRM
- `POST /api/save-order` writes to `webshop_orders`

If `coach_checkout_requests` is not created yet, run `supabase/coach_checkout_requests.sql`.
Then run `supabase/coach_paid_accounts.sql` so paid Stripe checkouts and app-access matching are stored.

The intern CRM still uses local browser storage until those screens are connected to these tables.
Paid TOF Coach accounts are read from `coach_checkout_requests` in `/admin-crm/betaald`.
