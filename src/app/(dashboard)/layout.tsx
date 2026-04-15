import { AuthProvider } from '@/context/AuthContext';

/**
 * Root layout for all authenticated routes.
 * Wraps the tree with AuthProvider so every page can call useAuth().
 */
export default function AuthenticatedRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
