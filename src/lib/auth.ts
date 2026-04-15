/**
 * Lightweight auth helpers — no external dependencies.
 * Credentials are validated server-side; the session token is a
 * base64-encoded JSON object stored in an httpOnly cookie.
 *
 * ⚠️  This is a demo implementation. Replace with a real JWT/OAuth
 *     library (e.g. NextAuth.js, jose) before going to production.
 */

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'employee';
}

/** In-memory user store – swap for a real DB query in production */
const USERS: Array<AuthUser & { password: string }> = [
  {
    id: '1',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'manager@example.com',
    password: 'manager123',
    name: 'Manager User',
    role: 'manager',
  },
  {
    id: '3',
    email: 'employee@example.com',
    password: 'employee123',
    name: 'Employee User',
    role: 'employee',
  },
];

export const AUTH_COOKIE = 'auth_session';

/**
 * Validate credentials and return the user (without password) or null.
 */
export function validateCredentials(
  email: string,
  password: string
): AuthUser | null {
  const user = USERS.find(
    (u) => u.email === email && u.password === password
  );
  if (!user) return null;
  const { password: _pw, ...rest } = user;
  void _pw; // intentionally unused
  return rest;
}

/**
 * Encode a session payload to a base64 string for cookie storage.
 * In production use a signed JWT (e.g. jose HS256).
 */
export function encodeSession(user: AuthUser): string {
  return Buffer.from(JSON.stringify(user)).toString('base64');
}

/**
 * Decode the session cookie value back to an AuthUser, or null on failure.
 */
export function decodeSession(token: string): AuthUser | null {
  try {
    const json = Buffer.from(token, 'base64').toString('utf-8');
    return JSON.parse(json) as AuthUser;
  } catch {
    return null;
  }
}
