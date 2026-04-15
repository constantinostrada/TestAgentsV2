import { NextRequest, NextResponse } from 'next/server';
import {
  validateCredentials,
  encodeSession,
  AUTH_COOKIE,
} from '@/lib/auth';

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { email?: string; password?: string };
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email y contraseña son obligatorios.' },
      { status: 400 }
    );
  }

  const user = validateCredentials(email.trim().toLowerCase(), password);

  if (!user) {
    return NextResponse.json(
      { error: 'Credenciales incorrectas. Verifica tu email y contraseña.' },
      { status: 401 }
    );
  }

  const token = encodeSession(user);

  const response = NextResponse.json({ user }, { status: 200 });

  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8, // 8 hours
    secure: process.env.NODE_ENV === 'production',
  });

  return response;
}
