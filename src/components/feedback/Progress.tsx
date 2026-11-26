import { ProgressBar as AriaProgressBar, Label } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { formatNumber, useLocale } from '../../i18n';

export interface ProgressBarProps {
  value: number;
  maxValue?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md';
  /** `segmented` splits the track into equal steps (e.g. 3 wheels per 200-point cycle). */
  type?: 'linear' | 'segmented';
  segments?: number;
  /** Marks along the track, as values (e.g. wheel unlock points). */
  marks?: number[];
  tone?: 'accent' | 'on-hero' | 'positive';
  /** Keep the label for screen readers only. */
  isLabelHidden?: boolean;
  className?: string;
}

/** Fills from the start side (right in RTL). Figma: `Progress Bar` (Linear / Segmented × sm / md). */
export function ProgressBar({ value, maxValue = 100, label, showValue, size = 'md', type = 'linear', segments = 3, marks, tone = 'accent', isLabelHidden, className }: ProgressBarProps) {
  const { locale } = useLocale();
  const pct = Math.max(0, Math.min(1, value / maxValue));
  const h = size === 'md' ? 'h-2.5' : 'h-1.5';
  const fill = { accent: 'bg-accent', 'on-hero': 'bg-hero-fg', positive: 'bg-status-positive-solid' }[tone];
  const track = tone === 'on-hero' ? 'bg-black/15' : 'bg-control-track';
  return (
    <AriaProgressBar value={value} maxValue={maxValue} aria-label={label ?? 'progress'} className={cn('flex w-full flex-col gap-2', className)}>
      {((label && !isLabelHidden) || showValue) && (
        <div className="flex items-center justify-between type-body-sm">
          {label && !isLabelHidden && <Label className="font-bold">{label}</Label>}
          {showValue && <span className="aq-num font-bold">{formatNumber(value, locale)} / {formatNumber(maxValue, locale)}</span>}
        </div>
      )}
      {type === 'segmented' ? (
        <div className="flex gap-1.5">
          {Array.from({ length: segments }).map((_, i) => {
            const segPct = Math.max(0, Math.min(1, pct * segments - i));
            return (
              <div key={i} className={cn('relative flex-1 overflow-hidden rounded-full', h, track)}>
                <div className={cn('absolute inset-y-0 start-0 rounded-full transition-[width] duration-500 ease-standard', fill)} style={{ width: `${segPct * 100}%` }} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className={cn('relative w-full overflow-hidden rounded-full', h, track)}>
          <div className={cn('absolute inset-y-0 start-0 rounded-full transition-[width] duration-500 ease-standard', fill)} style={{ width: `${pct * 100}%` }} />
          {marks?.map((m) => (
            <span key={m} aria-hidden className="absolute inset-y-0 w-0.5 bg-surface/80" style={{ insetInlineStart: `${(m / maxValue) * 100}%` }} />
          ))}
        </div>
      )}
    </AriaProgressBar>
  );
}

export interface ProgressCircleProps {
  value: number;
  maxValue?: number;
  size?: 'md' | 'lg';
  label?: string;
  isIndeterminate?: boolean;
  className?: string;
}

/** Target achievement ring. Figma: `Progress Circle` (25 / 60 / 100 × md / lg). */
export function ProgressCircle({ value, maxValue = 100, size = 'md', label, isIndeterminate, className }: ProgressCircleProps) {
  const px = size === 'lg' ? 96 : 64;
  const stroke = size === 'lg' ? 8 : 6;
  const r = (px - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value / maxValue));
  return (
    <AriaProgressBar value={value} maxValue={maxValue} isIndeterminate={isIndeterminate} aria-label={label ?? 'progress'} className={cn('relative inline-grid place-items-center', className)} style={{ width: px, height: px }}>
      <svg width={px} height={px} className={cn('-rotate-90', isIndeterminate && 'animate-spin')} aria-hidden>
        <circle cx={px / 2} cy={px / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-control-track" />
        <circle
          cx={px / 2} cy={px / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round"
          className={cn('transition-[stroke-dashoffset] duration-700 ease-standard', pct >= 1 ? 'stroke-status-positive-solid' : 'stroke-accent')}
          strokeDasharray={c} strokeDashoffset={isIndeterminate ? c * 0.7 : c * (1 - pct)}
        />
      </svg>
      {!isIndeterminate && <span className={cn('aq-num absolute font-bold text-fg-primary', size === 'lg' ? 'type-number-md' : 'type-number-sm')}>{Math.round(pct * 100)}%</span>}
    </AriaProgressBar>
  );
}
