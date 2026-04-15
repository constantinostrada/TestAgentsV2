import { redirect } from 'next/navigation';

/**
 * Root route — redirect to /login.
 * The middleware will further redirect to /dashboard if the user is
 * already authenticated.
 */
export default function RootPage() {
  redirect('/login');
}
