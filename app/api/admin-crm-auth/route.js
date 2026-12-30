import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { ADMIN_CRM_COOKIE, adminCrmPassword, adminCrmToken } from '@/lib/adminCrmAuth';

export async function GET() {
  const cookieStore = cookies();
  const value = cookieStore.get(ADMIN_CRM_COOKIE)?.value;
  const expected = await adminCrmToken();
  return NextResponse.json({ ok: value === expected });
}

export async function POST(request) {
  let password = '';
  try {
    const body = await request.json();
    password = String(body?.password || '');
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (password !== adminCrmPassword()) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_CRM_COOKIE, await adminCrmToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_CRM_COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}
