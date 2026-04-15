import type { MonthlySales } from '@/types/dashboard';
import { TrendBadge } from './TrendBadge';

interface SalesHeroProps {
  data: MonthlySales;
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SalesHero({ data }: SalesHeroProps) {
  const formatted = formatCurrency(data.totalAmount, data.currency);
  const previousFormatted = formatCurrency(data.previousAmount, data.currency);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-10 shadow-2xl">
      {/* Decorative background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Glow accent */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="relative">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-slate-400 text-sm font-medium tracking-widest uppercase mb-1">
              Total de Ventas
            </p>
            <p className="text-slate-300 text-base">
              {data.month} {data.year}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-slate-700/60 border border-slate-600/40 px-4 py-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 text-sm font-medium">En vivo</span>
          </div>
        </div>

        {/* Big number */}
        <div className="mb-6">
          <span className="block text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none tabular-nums">
            {formatted}
          </span>
        </div>

        {/* Trend row */}
        <div className="flex flex-wrap items-center gap-4">
          <TrendBadge percent={data.changePercent} trend={data.trend} size="lg" />
          <p className="text-slate-400 text-sm">
            vs.{' '}
            <span className="text-slate-300 font-medium">{previousFormatted}</span>{' '}
            el mes anterior
          </p>
        </div>

        {/* Progress bar */}
        <div className="mt-8">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Progreso de meta mensual</span>
            <span className="text-slate-300 font-medium">71%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-700">
            <div
              className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all duration-700"
              style={{ width: '71%' }}
            />
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Meta: {formatCurrency(400_000, data.currency)}
          </p>
        </div>
      </div>
    </div>
  );
}
