export const ADMIN_CRM_COOKIE = 'admin_crm_auth';

export function adminCrmPassword() {
  return process.env.ADMIN_CRM_PASSWORD || 'Oostvoorne2027';
}

export async function adminCrmToken(password = adminCrmPassword()) {
  const data = new TextEncoder().encode(`admin-crm:${password}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function isAdminCrmPath(pathname) {
  return pathname === '/admin-crm' || pathname.startsWith('/admin-crm/');
}

export function safeAdminCrmNext(value) {
  if (typeof value !== 'string') return '/admin-crm';
  if (!value.startsWith('/admin-crm')) return '/admin-crm';
  if (value.startsWith('/admin-crm/login')) return '/admin-crm';
  if (value.includes('://') || value.includes('\\')) return '/admin-crm';
  return value;
}
