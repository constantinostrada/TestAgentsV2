import type { TrendDirection } from '@/types/dashboard';

interface TrendBadgeProps {
  percent: number;
  trend: TrendDirection;
  size?: 'sm' | 'md' | 'lg';
}

export function TrendBadge({ percent, trend, size = 'md' }: TrendBadgeProps) {
  const isUp = trend === 'up';
  const isNeutral = trend === 'neutral';

  const colorClasses = isNeutral
    ? 'bg-slate-100 text-slate-500'
    : isUp
      ? 'bg-emerald-50 text-emerald-600'
      : 'bg-rose-50 text-rose-600';

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-0.5',
    md: 'text-sm px-2.5 py-1 gap-1',
    lg: 'text-base px-3 py-1.5 gap-1',
  };

  const arrowSize = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  const absPercent = Math.abs(percent);

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full ${colorClasses} ${sizeClasses[size]}`}
    >
      {!isNeutral && (
        <svg
          className={`${arrowSize[size]} flex-shrink-0`}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          {isUp ? (
            <path
              d="M8 3L14 10H2L8 3Z"
              fill="currentColor"
            />
          ) : (
            <path
              d="M8 13L2 6H14L8 13Z"
              fill="currentColor"
            />
          )}
        </svg>
      )}
      {absPercent.toFixed(1)}%
    </span>
  );
}
