import clsx from 'clsx';
import { statusTooltips } from '@/lib/status';

export type StatusVariant = 'NORMAL' | 'LIMIT' | 'HIGH' | 'LOW' | 'MISSING';

const statusConfig: Record<StatusVariant, { label: string; className: string }> = {
  NORMAL: {
    label: 'Normal',
    className: 'bg-success/10 text-success'
  },
  LIMIT: {
    label: 'Límite',
    className: 'bg-warning/10 text-warning'
  },
  HIGH: {
    label: 'Alto',
    className: 'bg-danger/10 text-danger'
  },
  LOW: {
    label: 'Bajo',
    className: 'bg-danger/10 text-danger'
  },
  MISSING: {
    label: 'Sin dato',
    className: 'bg-slate-200 text-slate-600'
  }
};

export function StatusPill({ status }: { status: StatusVariant }) {
  const config = statusConfig[status] ?? statusConfig.MISSING;

  return (
    <span
      title={statusTooltips[status] ?? statusTooltips.MISSING}
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
