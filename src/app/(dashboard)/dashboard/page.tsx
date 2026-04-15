'use client';

import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name ?? '…'}!
        </h1>
        <p className="mt-1 text-gray-500">
          You are signed in as{' '}
          <span className="font-medium capitalize text-blue-600">
            {user?.role}
          </span>
          .
        </p>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          title="🔐 Authenticated"
          description="Your session is active and protected by a signed JWT stored in an httpOnly cookie."
        />
        <Card
          title="🛡️ Route Protection"
          description="This dashboard is guarded by Next.js middleware. Unauthenticated users are redirected to /login."
        />
        <Card
          title="👤 Role-based"
          description={`Your role is "${user?.role ?? '…'}". Access can be further scoped per role using the auth context.`}
        />
      </div>

      {/* Session detail */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-base font-semibold text-gray-800">
          Session Details
        </h2>
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div className="flex flex-col">
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
              ID
            </dt>
            <dd className="mt-0.5 font-mono text-gray-800">{user?.id}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Email
            </dt>
            <dd className="mt-0.5 text-gray-800">{user?.email}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Name
            </dt>
            <dd className="mt-0.5 text-gray-800">{user?.name}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
              Role
            </dt>
            <dd className="mt-0.5 capitalize text-gray-800">{user?.role}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
