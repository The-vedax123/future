import { cn } from '../../lib/utils';

const variants = {
  default: 'bg-green-600 text-white hover:bg-green-700',
  outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-navy',
  ghost: 'hover:bg-slate-100 text-navy',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  navy: 'bg-navy text-white hover:bg-navy-light',
};

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4',
  lg: 'h-11 px-6 text-base',
};

export function Button({ className, variant = 'default', size = 'md', children, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
