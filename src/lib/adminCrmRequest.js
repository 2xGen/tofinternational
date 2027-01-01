import { ADMIN_CRM_COOKIE, adminCrmToken } from '@/lib/adminCrmAuth';

export async function isAdminCrmRequest(request) {
  const cookie = request.cookies.get(ADMIN_CRM_COOKIE)?.value;
  if (!cookie) return false;
  return cookie === (await adminCrmToken());
}
