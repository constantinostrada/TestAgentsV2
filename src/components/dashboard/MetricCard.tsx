import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MetricCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  /** Tailwind accent colour classes applied to the icon wrapper */
  accent?: string;
  sub?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  icon,
  accent = 'bg-blue-50 text-blue-600',
  sub,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-5 transition-shadow hover:shadow-md',
        className,
      )}
    >
      <div className={cn('flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-2xl', accent)}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
        <p className="text-3xl font-bold text-gray-900 leading-tight">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
