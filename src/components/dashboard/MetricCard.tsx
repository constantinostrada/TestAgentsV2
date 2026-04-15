import type { KpiMetric } from '@/types/dashboard';
import { TrendBadge } from './TrendBadge';

interface MetricCardProps {
  metric: KpiMetric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const accentColor =
    metric.trend === 'up'
      ? 'from-emerald-500/10 to-emerald-500/0 border-emerald-500/20'
      : metric.trend === 'down'
        ? 'from-rose-500/10 to-rose-500/0 border-rose-500/20'
        : 'from-slate-500/10 to-slate-500/0 border-slate-500/20';

  const iconBg =
    metric.trend === 'up'
      ? 'bg-emerald-50 ring-emerald-100'
      : metric.trend === 'down'
        ? 'bg-rose-50 ring-rose-100'
        : 'bg-slate-50 ring-slate-100';

  return (
    <div
      className={`group relative rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg overflow-hidden ${accentColor}`}
    >
      {/* Top gradient accent bar */}
      <div
        className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${
          metric.trend === 'up'
            ? 'from-emerald-400 via-emerald-300 to-transparent'
            : metric.trend === 'down'
              ? 'from-rose-400 via-rose-300 to-transparent'
              : 'from-slate-400 via-slate-300 to-transparent'
        }`}
      />

      <div className="p-6">
        {/* Icon + label row */}
        <div className="flex items-start justify-between mb-5">
          <div className={`rounded-xl p-2.5 ring-4 ${iconBg}`}>
            <span className="text-xl leading-none" role="img" aria-label={metric.label}>
              {metric.icon}
            </span>
          </div>
          <TrendBadge percent={metric.changePercent} trend={metric.trend} size="sm" />
        </div>

        {/* Value */}
        <p className="text-3xl font-black text-slate-900 tracking-tight tabular-nums mb-1">
          {metric.formattedValue}
        </p>

        {/* Label */}
        <p className="text-sm font-semibold text-slate-700 mb-1">{metric.label}</p>

        {/* Description */}
        <p className="text-xs text-slate-400">{metric.description}</p>
      </div>
    </div>
  );
}
