import { cn } from '@/lib/utils';

type BadgeVariant = 'admin' | 'user' | 'success' | 'warning' | 'error' | 'default';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  admin: 'bg-purple-100 text-purple-700 ring-1 ring-purple-200',
  user: 'bg-blue-100 text-blue-700 ring-1 ring-blue-200',
  success: 'bg-green-100 text-green-700 ring-1 ring-green-200',
  warning: 'bg-yellow-100 text-yellow-700 ring-1 ring-yellow-200',
  error: 'bg-red-100 text-red-700 ring-1 ring-red-200',
  default: 'bg-gray-100 text-gray-700 ring-1 ring-gray-200',
};

export function Badge({ label, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-0.5 text-sm font-medium',
        variantStyles[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
