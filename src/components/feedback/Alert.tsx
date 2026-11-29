import { type ReactNode } from 'react';
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';
import { tv } from 'tailwind-variants';
import { useT, sx } from '../../i18n';

const alert = tv({
  base: 'flex w-full items-start gap-3 rounded-lg border p-4 text-fg-primary',
  variants: {
    color: {
      info: 'border-status-info-border bg-status-info-soft [&_.aq-alert-icon]:text-status-info-solid',
      success: 'border-status-positive-border bg-status-positive-soft [&_.aq-alert-icon]:text-status-positive-solid',
      warning: 'border-status-warning-border bg-status-warning-soft [&_.aq-alert-icon]:text-status-warning-solid',
      negative: 'border-status-negative-border bg-status-negative-soft [&_.aq-alert-icon]:text-status-negative-solid',
    },
  },
  defaultVariants: { color: 'info' },
});

const icons = { info: Info, success: CheckCircle2, warning: AlertTriangle, negative: XCircle };

export interface AlertProps {
  color?: 'info' | 'success' | 'warning' | 'negative';
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  onClose?: () => void;
  className?: string;
}

/** Inline message ('طلب التكويد قيد المراجعة'). Figma: `Alert` (Color × Direction, Show action, Closable). */
export function Alert({ color = 'info', title, description, action, onClose, className }: AlertProps) {
  const t = useT();
  const Icon = icons[color];
  return (
    <div role={color === 'negative' || color === 'warning' ? 'alert' : 'status'} className={alert({ color, className })}>
      <Icon aria-hidden className="aq-alert-icon mt-0.5 size-5 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="type-body-md font-bold">{title}</p>
        {description && <p className="type-body-sm text-fg-secondary">{description}</p>}
        {action && <div className="mt-2">{action}</div>}
      </div>
      {onClose && (
        <button type="button" aria-label={t('action/close')} onClick={onClose} className="-m-1 grid size-8 cursor-pointer place-items-center rounded-full outline-none hover:bg-hover focus-visible:focus-ring">
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
