import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const variants = {
  success: {
    wrapper: 'bg-green-50 border-green-200 text-green-800',
    icon: CheckCircle2,
  },
  error: {
    wrapper: 'bg-red-50 border-red-200 text-red-800',
    icon: AlertCircle,
  },
  info: {
    wrapper: 'bg-blue-50 border-blue-200 text-blue-800',
    icon: Info,
  },
};

export default function AlertMessage({ variant = 'info', title, children, onClose }) {
  const config = variants[variant] || variants.info;
  const Icon = config.icon;

  return (
    <div className={cn('flex gap-3 rounded-lg border p-4', config.wrapper)} role="alert">
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold">{title}</p>}
        {children && <p className={cn('text-sm', title && 'mt-1')}>{children}</p>}
      </div>
      {onClose && (
        <button type="button" onClick={onClose} className="text-sm font-medium opacity-70 hover:opacity-100">
          Dismiss
        </button>
      )}
    </div>
  );
}
