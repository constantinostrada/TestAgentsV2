import { cn } from '@/lib/utils';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeStyles = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-16 h-16 text-2xl',
  xl: 'w-24 h-24 text-3xl',
};

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initials = getInitials(name);

  return (
    <div
      aria-label={`Avatar de ${name}`}
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-blue-600 font-semibold text-white select-none shrink-0',
        sizeStyles[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}
