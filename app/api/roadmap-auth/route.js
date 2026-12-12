import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import crypto from 'crypto';

function expectedToken() {
  const secret = process.env.ROADMAP_PASSWORD || 'tof2027';
  return crypto.createHash('sha256').update(`roadmap:${secret}`).digest('hex');
}

export async function GET() {
  const cookieStore = cookies();
  const value = cookieStore.get('roadmap_auth')?.value;
  return NextResponse.json({ ok: value === expectedToken() });
}

export async function POST(request) {
  let password = '';
  try {
    const body = await request.json();
    password = String(body?.password || '');
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const expected = process.env.ROADMAP_PASSWORD || 'tof2027';
  if (password !== expected) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set('roadmap_auth', expectedToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  return response;
}
