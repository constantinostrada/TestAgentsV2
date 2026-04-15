import type { Metadata } from 'next';
import { DASHBOARD_DATA } from '@/data/dashboard';
import { SalesHero } from '@/components/dashboard/SalesHero';
import { KpiGrid } from '@/components/dashboard/KpiGrid';

export const metadata: Metadata = {
  title: 'Dashboard — Métricas de Ventas',
  description: 'Métricas y KPIs de ventas del mes en curso.',
};

export default function DashboardPage() {
  const { monthlySales, kpis, lastUpdated } = DASHBOARD_DATA;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">

        {/* Page header */}
        <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-blue-600 tracking-widest uppercase mb-1">
              Panel de Control
            </p>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Métricas de Ventas
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <svg
              className="w-4 h-4 text-slate-400"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5H10.75V5z"
                clipRule="evenodd"
              />
            </svg>
            Actualizado: {lastUpdated}
          </div>
        </header>

        {/* Main content stack */}
        <div className="flex flex-col gap-8">
          {/* Hero — total sales + trend */}
          <SalesHero data={monthlySales} />

          {/* KPI cards grid */}
          <KpiGrid metrics={kpis} />

          {/* Footer note */}
          <p className="text-center text-xs text-slate-400 pb-4">
            Los datos son ilustrativos y corresponden al período{' '}
            <span className="font-medium text-slate-500">
              {monthlySales.month} {monthlySales.year}
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
