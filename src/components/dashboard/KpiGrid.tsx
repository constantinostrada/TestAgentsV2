import type { KpiMetric } from '@/types/dashboard';
import { MetricCard } from './MetricCard';

interface KpiGridProps {
  metrics: KpiMetric[];
}

export function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <div>
      <h2 className="text-xs font-semibold text-slate-500 tracking-widest uppercase mb-4">
        Indicadores Clave
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </div>
    </div>
  );
}
