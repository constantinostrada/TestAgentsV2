'use client';

import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';

const ROLE_LABELS: Record<string, string> = {
  admin: 'Administrador',
  manager: 'Gerente',
  employee: 'Empleado',
};

const STATS = [
  { label: 'Empleados', value: '24', icon: '👤', change: '+2 este mes' },
  { label: 'Equipos asignados', value: '38', icon: '💻', change: '+5 esta semana' },
  { label: 'Vacaciones pendientes', value: '7', icon: '📅', change: '3 urgentes' },
  { label: 'Incidencias abiertas', value: '3', icon: '⚠️', change: '-1 vs ayer' },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white shadow">
        <p className="text-sm text-blue-200">
          {ROLE_LABELS[user?.role ?? ''] ?? 'Usuario'}
        </p>
        <h1 className="mt-0.5 text-2xl font-bold">
          ¡Bienvenido, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="mt-1 text-sm text-blue-200">
          Aquí tienes un resumen de la actividad reciente.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <Card key={stat.label} variant="bordered" className="p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="mt-1 text-xs text-gray-400">{stat.change}</p>
              </div>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Placeholder sections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card variant="bordered" className="p-5">
          <h2 className="mb-4 font-semibold text-gray-900">Actividad reciente</h2>
          <ul className="space-y-3">
            {[
              { text: 'Juan García solicitó vacaciones del 1–10 jul.', time: 'hace 2h' },
              { text: 'Nuevo equipo MacBook Pro asignado a Ana López.', time: 'hace 4h' },
              { text: 'Carlos Ruiz incorporado al equipo de Desarrollo.', time: 'ayer' },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                <span className="flex-1 text-gray-700">{item.text}</span>
                <span className="shrink-0 text-xs text-gray-400">{item.time}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card variant="bordered" className="p-5">
          <h2 className="mb-4 font-semibold text-gray-900">Accesos rápidos</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Ver empleados', icon: '👥', href: '/dashboard/empleados' },
              { label: 'Equipamiento', icon: '🖥️', href: '/dashboard/equipamiento' },
              { label: 'Vacaciones', icon: '🏖️', href: '/dashboard/vacaciones' },
              { label: 'Reportes', icon: '📊', href: '/dashboard/reportes' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                <span>{item.icon}</span>
                {item.label}
              </a>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
