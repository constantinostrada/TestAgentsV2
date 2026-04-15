import { NextRequest, NextResponse } from 'next/server';
import { decodeSession, AUTH_COOKIE } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const token = req.cookies.get(AUTH_COOKIE)?.value;

  if (!token) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }

  const user = decodeSession(token);

  if (!user) {
    return NextResponse.json({ error: 'Sesión inválida.' }, { status: 401 });
  }

  return NextResponse.json({ user }, { status: 200 });
}
