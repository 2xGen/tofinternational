import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isAdminCrmRequest } from '@/lib/adminCrmRequest';

const APP_ACCESS = new Set(['wacht_op_registratie', 'toegang_gegeven']);

const getSupabase = () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRole) return null;
  return createClient(supabaseUrl, serviceRole, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
};

const mapAccount = (row) => ({
  id: row.id,
  createdAt: row.created_at,
  paidAt: row.paid_at || row.created_at,
  name: row.name,
  email: row.email,
  phone: row.phone,
  product: row.product,
  priceLabel: row.price_label,
  paymentStatus:
    row.payment_status ||
    (row.stripe_session_id ? 'paid' : Object.prototype.hasOwnProperty.call(row, 'payment_status') ? 'pending' : 'paid'),
  stripeSessionId: row.stripe_session_id || '',
  appAccess: row.app_access || 'wacht_op_registratie',
});

export async function GET(request) {
  if (!(await isAdminCrmRequest(request))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: 'Supabase is not configured' }, { status: 500 });
  }

  const { data, error } = await supabase
    .from('coach_checkout_requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Paid accounts list error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    accounts: (data || []).map(mapAccount),
  });
}

export async function PATCH(request) {
  if (!(await isAdminCrmRequest(request))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: 'Supabase is not configured' }, { status: 500 });
  }

  const body = await request.json().catch(() => ({}));
  const id = Number(body?.id);
  const appAccess = String(body?.appAccess || '');

  if (!Number.isInteger(id) || id < 1 || !APP_ACCESS.has(appAccess)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('coach_checkout_requests')
    .update({
      app_access: appAccess,
      app_access_updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .maybeSingle();

  if (error) {
    console.error('Paid account update error:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  return NextResponse.json({ ok: true, account: mapAccount(data) });
}
