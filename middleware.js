import { NextResponse } from 'next/server';
import { ADMIN_CRM_COOKIE, adminCrmToken, isAdminCrmPath } from '@/lib/adminCrmAuth';

const publicPaths = [
  '/',
  '/coaches',
  '/coach',
  '/clubs',
  '/club',
  '/methodology',
  '/platform',
  '/coaching-videos',
  '/licenses',
  '/about',
  '/contact',
  '/checkout',
  '/federations',
  '/federation',
  '/ambassadors/ruben-neyens',
  '/privacy',
  '/terms',
  '/commercial-roadmap-2027',
  '/commercial-roadmap',
  '/admin-crm',
];

const CRM_ROBOTS = 'noindex, nofollow, noarchive, nosnippet, noimageindex';

function withCrmHeaders(response) {
  response.headers.set('x-locale', 'nl');
  response.headers.set('x-robots-tag', CRM_ROBOTS);
  response.headers.set('cache-control', 'no-store, no-cache, must-revalidate, private');
  return response;
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.includes('.')) {
    return NextResponse.next();
  }

  if (isAdminCrmPath(pathname)) {
    const expected = await adminCrmToken();
    const authed = request.cookies.get(ADMIN_CRM_COOKIE)?.value === expected;
    const isLogin = pathname === '/admin-crm/login';

    if (!authed && !isLogin) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/admin-crm/login';
      loginUrl.search = '';
      loginUrl.searchParams.set('next', `${pathname}${request.nextUrl.search || ''}`);
      return withCrmHeaders(NextResponse.redirect(loginUrl));
    }

    if (authed && isLogin) {
      const dest = request.nextUrl.clone();
      dest.pathname = '/admin-crm';
      dest.search = '';
      return withCrmHeaders(NextResponse.redirect(dest));
    }

    return withCrmHeaders(NextResponse.next());
  }

  if (pathname === '/commercial-roadmap' || pathname === '/commercial-roadmap/') {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/commercial-roadmap-2027';
    return NextResponse.redirect(redirectUrl);
  }

  if (publicPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    const response = NextResponse.next();
    response.headers.set('x-locale', 'en');
    return response;
  }

  const homeUrl = request.nextUrl.clone();
  homeUrl.pathname = '/';
  return NextResponse.redirect(homeUrl);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
