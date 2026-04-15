import { AuthProvider } from '@/context/AuthContext';

/**
 * Layout for auth pages (/login, etc.).
 * Wraps with AuthProvider so the login page can call useAuth()
 * to check if the user is already signed in.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
