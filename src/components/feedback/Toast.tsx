import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { Spinner } from '../actions/Spinner';
import { sx } from '../../i18n';

export type ToastType = 'success' | 'error' | 'info' | 'loading';

export interface ToastProps {
  type?: ToastType;
  title: ReactNode;
  description?: ReactNode;
  action?: { label: string; onPress: () => void };
  onClose?: () => void;
  className?: string;
}

const icon = {
  success: <CheckCircle2 className="size-5 text-status-positive-solid" />,
  error: <XCircle className="size-5 text-status-negative-solid" />,
  info: <Info className="size-5 text-status-info-solid" />,
  loading: <Spinner size="sm" tone="inverse" />,
};

/** Dark, short-lived confirmation ('تم إضافة 4 نقاط'). Figma: `Toast` (Success / Error / Info / Loading). */
export function Toast({ type = 'success', title, description, action, onClose, className }: ToastProps) {
  return (
    <div role={type === 'error' ? 'alert' : 'status'} className={cn('flex w-full max-w-[358px] items-center gap-3 rounded-lg bg-inverse p-3 ps-4 text-fg-inverse shadow-modal animate-[aq-fade-up_200ms_var(--ease-standard)]', className)}>
      <span className="shrink-0">{icon[type]}</span>
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="type-body-sm font-bold">{title}</p>
        {description && <p className="type-caption-md opacity-75">{description}</p>}
      </div>
      {action && (
        <button type="button" onClick={action.onPress} className="cursor-pointer rounded-md px-2 py-1 type-button-sm text-accent outline-none hover:bg-white/10 focus-visible:focus-ring">
          {action.label}
        </button>
      )}
      {onClose && (
        <button type="button" aria-label="Close" onClick={onClose} className="grid size-8 cursor-pointer place-items-center rounded-full outline-none hover:bg-white/10 focus-visible:focus-ring">
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

interface QueuedToast extends ToastProps { id: number; timeout: number }
const ToastContext = createContext<{ show: (t: ToastProps & { timeout?: number }) => number; dismiss: (id: number) => void } | null>(null);

/** Hosts the toast stack (aria-live) at the bottom of the screen above the nav. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<QueuedToast[]>([]);
  const nextId = useRef(1);
  const dismiss = useCallback((id: number) => setToasts((ts) => ts.filter((t) => t.id !== id)), []);
  const show = useCallback((t: ToastProps & { timeout?: number }) => {
    const id = nextId.current++;
    const timeout = t.timeout ?? (t.type === 'loading' ? 0 : 4000);
    setToasts((ts) => [...ts.slice(-2), { ...t, id, timeout }]);
    if (timeout) setTimeout(() => dismiss(id), timeout);
    return id;
  }, [dismiss]);
  return (
    <ToastContext.Provider value={{ show, dismiss }}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex flex-col items-center gap-2 px-4">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto w-full max-w-[358px]">
            <Toast {...t} onClose={() => dismiss(t.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
