import { NextRequest, NextResponse } from 'next/server';
import { decodeSession, AUTH_COOKIE } from '@/lib/auth';

const PUBLIC_PATHS = ['/login', '/api/auth/login'];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p));
  const token = req.cookies.get(AUTH_COOKIE)?.value;
  const user = token ? decodeSession(token) : null;

  // Already authenticated → redirect away from /login to dashboard
  if (isPublic && user) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  // Unauthenticated → redirect to /login, preserving the intended path
  if (!isPublic && !user) {
    const loginUrl = new URL('/login', req.url);
    if (pathname !== '/') {
      loginUrl.searchParams.set('next', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static  (static files)
     * - _next/image   (image optimisation)
     * - favicon.ico, robots.txt
     * - API routes other than auth (they handle their own auth)
     */
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|api/).*)',
  ],
};
