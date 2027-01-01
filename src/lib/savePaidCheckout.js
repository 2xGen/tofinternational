import { createClient } from '@supabase/supabase-js';

const getSupabase = () => {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRole) return null;
  return createClient(supabaseUrl, serviceRole, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
};

const missingPaidColumns = (error) =>
  /stripe_session_id|paid_at|payment_status|app_access/i.test(error?.message || '');

export async function savePaidCheckout(session) {
  const supabase = getSupabase();
  if (!supabase) return { saved: false, created: false };

  const name = String(session.metadata?.name || session.customer_details?.name || '').trim();
  const email = String(
    session.metadata?.email || session.customer_details?.email || session.customer_email || ''
  ).trim();
  const phone = String(
    session.metadata?.phone || session.customer_details?.phone || ''
  ).trim();

  if (!name || !email) return { saved: false, created: false };

  const baseRow = {
    name,
    email,
    phone: phone || 'Not provided',
    consent: true,
    product: session.metadata?.product || 'TOF Coach',
    price_label: session.metadata?.price_label || '$120/year',
  };

  const paidRow = {
    ...baseRow,
    stripe_session_id: session.id || null,
    paid_at: new Date().toISOString(),
    payment_status: 'paid',
    app_access: 'wacht_op_registratie',
  };

  if (session.id) {
    const existing = await supabase
      .from('coach_checkout_requests')
      .select('id')
      .eq('stripe_session_id', session.id)
      .maybeSingle();

    if (!existing.error && existing.data?.id) {
      return { saved: true, created: false };
    }

    if (existing.error && missingPaidColumns(existing.error)) {
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const recent = await supabase
        .from('coach_checkout_requests')
        .select('id')
        .eq('email', email)
        .gte('created_at', since)
        .limit(1);

      if (!recent.error && recent.data?.length) {
        return { saved: true, created: false };
      }
    }
  }

  const paidInsert = await supabase.from('coach_checkout_requests').insert(paidRow);
  if (!paidInsert.error) return { saved: true, created: true };

  if (paidInsert.error?.code === '23505') return { saved: true, created: false };

  if (missingPaidColumns(paidInsert.error)) {
    const fallback = await supabase.from('coach_checkout_requests').insert(baseRow);
    if (!fallback.error) return { saved: true, created: true };
    console.error('Paid checkout Supabase insert error:', fallback.error);
    return { saved: false, created: false };
  }

  console.error('Paid checkout Supabase insert error:', paidInsert.error);
  return { saved: false, created: false };
}
