import { Card, CardContent } from './ui/card';
import { cn } from '../lib/utils';

export default function StatCard({ title, value, subtitle, icon: Icon, variant = 'default' }) {
  const variants = {
    default: 'bg-white',
    green: 'bg-green-50 border-green-100',
    navy: 'bg-navy text-white border-navy',
  };
  return (
    <Card className={cn(variants[variant])}>
      <CardContent className="flex items-start justify-between gap-3 pt-5">
        <div>
          <p className={cn('text-sm', variant === 'navy' ? 'text-slate-300' : 'text-slate-500')}>{title}</p>
          <p className={cn('mt-1 text-2xl font-bold', variant === 'navy' ? 'text-white' : 'text-navy')}>{value}</p>
          {subtitle && <p className={cn('mt-1 text-xs', variant === 'navy' ? 'text-slate-300' : 'text-slate-500')}>{subtitle}</p>}
        </div>
        {Icon && (
          <div className={cn('rounded-lg p-2', variant === 'navy' ? 'bg-white/10' : 'bg-green-100 text-green-700')}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
