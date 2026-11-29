import { CheckCircle2, XCircle, Zap, AlertTriangle, Copy } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, useLocale, sx } from '../../i18n';
import { Button } from '../actions/Button';

export type ScanState = 'scanning' | 'valid' | 'invalid';

/** Camera viewfinder with corner frame and scan line. Figma: `Scan Frame` (Scanning / Valid / Invalid). */
export function ScanFrame({ state = 'scanning', message, className }: { state?: ScanState; message?: string; className?: string }) {
  const t = useT();
  const color = { scanning: 'border-accent', valid: 'border-status-positive-solid', invalid: 'border-status-negative-solid' }[state];
  const corner = cn('absolute size-10 border-[4px]', color);
  return (
    <div className={cn('relative flex aspect-[9/12] w-full max-w-[360px] flex-col items-center justify-center overflow-hidden rounded-xl bg-[#0b0a08] text-white', className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#3f3a31_0%,#0b0a08_70%)] opacity-70" />
      <div className="relative size-56">
        <span className={cn(corner, 'start-0 top-0 rounded-ss-xl border-e-0 border-b-0')} />
        <span className={cn(corner, 'end-0 top-0 rounded-se-xl border-s-0 border-b-0')} />
        <span className={cn(corner, 'start-0 bottom-0 rounded-es-xl border-e-0 border-t-0')} />
        <span className={cn(corner, 'end-0 bottom-0 rounded-ee-xl border-s-0 border-t-0')} />
        {state === 'scanning' && <span className="absolute inset-x-6 h-0.5 rounded-full bg-accent shadow-[0_0_12px_var(--aq-gold-400)] animate-[aq-scan_2.2s_ease-in-out_infinite]" />}
        {state === 'valid' && <CheckCircle2 className="absolute inset-0 m-auto size-16 text-status-positive-solid animate-[aq-pop_300ms]" />}
        {state === 'invalid' && <XCircle className="absolute inset-0 m-auto size-16 text-status-negative-solid animate-[aq-pop_300ms]" />}
      </div>
      <p role="status" className="relative mt-8 rounded-full bg-black/50 px-4 py-2 type-body-sm font-bold">
        {message ?? (state === 'scanning' ? t('loyalty/scan-hint') : state === 'valid' ? t('loyalty/points-added') : t('field/error'))}
      </p>
      <button type="button" aria-label="Torch" className="relative mt-6 grid size-12 cursor-pointer place-items-center rounded-full bg-white/15 outline-none hover:bg-white/25 focus-visible:focus-ring"><Zap className="size-5" /></button>
    </div>
  );
}

export type ScanResultType = 'success' | 'already-scanned' | 'invalid';

export interface ScanResultProps { result: ScanResultType; points?: number; onConfirm?: () => void; onRetry?: () => void; className?: string }

/** Sheet content after a scan. Confirm sends once. Figma: `Scan Result` (Success / Already Scanned / Invalid). */
export function ScanResult({ result, points = 4, onConfirm, onRetry, className }: ScanResultProps) {
  const t = useT();
  const { locale } = useLocale();
  const ar = locale === 'ar';
  const cfg = {
    success: { icon: <CheckCircle2 />, tone: 'bg-status-positive-soft text-status-positive-solid', title: t('loyalty/points-added'), body: t('loyalty/product-50') },
    'already-scanned': { icon: <Copy />, tone: 'bg-status-warning-soft text-status-warning-solid', title: ar ? 'الكود ده اتمسح قبل كده' : 'This code was already scanned', body: ar ? 'كل كود بيتمسح مرة واحدة بس.' : 'Each code can be scanned only once.' },
    invalid: { icon: <AlertTriangle />, tone: 'bg-status-negative-soft text-status-negative-solid', title: ar ? sx('الكود مش صحيح') : 'Invalid code', body: t('state/error-body') },
  }[result];
  return (
    <div className={cn('flex flex-col items-center gap-3 rounded-xl bg-surface p-6 text-center', className)}>
      <span className={cn('grid size-16 place-items-center rounded-full [&_svg]:size-8', cfg.tone)}>{cfg.icon}</span>
      <h3 className="type-title-lg">{cfg.title}</h3>
      {result === 'success' && <span dir="ltr" className="aq-num type-display-number text-fg-link animate-[aq-pop_400ms]">+{points}</span>}
      <p className="type-body-sm text-fg-secondary">{cfg.body}</p>
      {result === 'success'
        ? <Button fullWidth onPress={onConfirm}>{t('action/done')}</Button>
        : <Button fullWidth variant="secondary" onPress={onRetry}>{t('action/retry')}</Button>}
    </div>
  );
}
