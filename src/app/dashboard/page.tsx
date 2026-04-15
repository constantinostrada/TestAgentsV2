import Link from 'next/link';
import { getEmployeeMetrics } from '@/lib/data/employees';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { DepartmentChart } from '@/components/dashboard/DepartmentChart';
import { RecentEmployees } from '@/components/dashboard/RecentEmployees';

export const metadata = {
  title: 'Dashboard · TestAgentsV2',
  description: 'Métricas y estadísticas de empleados',
};

// ─── SVG icon helpers (inline, no extra dep) ─────────────────────────────────

function UsersIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10 13.67l6.59-6.59L18 8.5l-8 8z" />
    </svg>
  );
}

function PauseCircleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const metrics = getEmployeeMetrics();
  const activeRate = Math.round((metrics.active / metrics.total) * 100);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-gray-400 hover:text-gray-600 transition-colors text-sm">
              ← Inicio
            </Link>
            <span className="text-gray-200">/</span>
            <span className="text-sm font-semibold text-gray-900">Dashboard</span>
          </div>
          <Link
            href="/employees"
            className="inline-flex items-center gap-1.5 text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zM6 8a2 2 0 11-4 0 2 2 0 014 0zM1.49 15.326a.78.78 0 01-.358-.442 3 3 0 014.308-3.516 6.484 6.484 0 00-1.905 3.959c-.023.222-.014.442.025.654a4.97 4.97 0 01-2.07-.655zM16.44 15.98a4.97 4.97 0 002.07-.654.78.78 0 00.357-.442 3 3 0 00-4.308-3.517 6.484 6.484 0 011.907 3.96 2.32 2.32 0 01-.026.654zM18 8a2 2 0 11-4 0 2 2 0 014 0zM5.304 16.19a.844.844 0 01-.277-.71 5 5 0 019.947 0 .843.843 0 01-.277.71A6.975 6.975 0 0110 17a6.974 6.974 0 01-4.696-1.81z" />
            </svg>
            Gestionar empleados
          </Link>
        </div>
      </header>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Page title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Métricas de empleados</h1>
          <p className="text-sm text-gray-500 mt-1">
            Resumen general del equipo · {metrics.total} empleados registrados
          </p>
        </div>

        {/* KPI cards */}
        <section aria-label="Indicadores clave">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              label="Total empleados"
              value={metrics.total}
              icon={<UsersIcon />}
              accent="bg-blue-50 text-blue-600"
              sub={`${metrics.byDepartment.length} departamentos`}
            />
            <MetricCard
              label="Empleados activos"
              value={metrics.active}
              icon={<CheckCircleIcon />}
              accent="bg-emerald-50 text-emerald-600"
              sub={`${activeRate}% del total`}
            />
            <MetricCard
              label="Empleados inactivos"
              value={metrics.inactive}
              icon={<PauseCircleIcon />}
              accent="bg-gray-50 text-gray-500"
              sub={`${100 - activeRate}% del total`}
            />
            <MetricCard
              label="Tasa de actividad"
              value={`${activeRate}%`}
              icon={<TrendUpIcon />}
              accent="bg-violet-50 text-violet-600"
              sub="Empleados activos / total"
            />
          </div>
        </section>

        {/* Status breakdown bar */}
        <section aria-label="Distribución por estado">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Estado del equipo</h2>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-emerald-500 rounded-l-full transition-all duration-700"
                  style={{ width: `${activeRate}%` }}
                />
                <div
                  className="h-full bg-gray-300 rounded-r-full transition-all duration-700"
                  style={{ width: `${100 - activeRate}%` }}
                />
              </div>
              <div className="flex items-center gap-4 flex-shrink-0 text-sm">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  <span className="text-gray-600">Activos</span>
                  <span className="font-semibold text-gray-900">{metrics.active}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-gray-300 inline-block" />
                  <span className="text-gray-600">Inactivos</span>
                  <span className="font-semibold text-gray-900">{metrics.inactive}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Department chart + Recent employees */}
        <section
          aria-label="Detalle por departamento y empleados recientes"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <DepartmentChart data={metrics.byDepartment} />
          <RecentEmployees employees={metrics.recentEmployees} />
        </section>

      </div>
    </main>
  );
}
