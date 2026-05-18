import { cn } from '../lib/utils';

export default function ProgressBar({ value = 0, label, showValue = true, status = 'ok' }) {
  const colors = {
    ok: 'bg-green-500',
    warning: 'bg-amber-500',
    exceeded: 'bg-red-500',
  };
  return (
    <div className="space-y-2">
      {(label || showValue) && (
        <div className="flex justify-between text-sm">
          {label && <span className="font-medium text-navy">{label}</span>}
          {showValue && <span className="text-slate-500">{Math.min(100, Math.round(value))}%</span>}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn('h-full rounded-full transition-all', colors[status] || colors.ok)}
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
    </div>
  );
}
