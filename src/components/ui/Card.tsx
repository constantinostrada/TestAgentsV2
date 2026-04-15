import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'bordered' | 'elevated';
}

export function Card({
  title,
  description,
  children,
  className = '',
  variant = 'elevated',
}: CardProps) {
  const baseStyles = 'rounded-lg p-6 transition-all duration-200 animate-fade-in';
  
  const variantStyles = {
    default: 'bg-white',
    bordered: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg hover:shadow-xl',
  };
  
  const cardClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;
  
  return (
    <div className={cardClasses}>
      {title && (
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {title}
        </h3>
      )}
      
      {description && (
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      )}
      
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
}