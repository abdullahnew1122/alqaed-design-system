import { Gift, Lock, Check, Disc3, ScanLine } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useCountUp } from '../../lib/useCountUp';
import { formatNumber, useLocale, useT } from '../../i18n';

export interface PointsHeroProps {
  balance: number;
  /** Points inside the current 200-point cycle. */
  cyclePoints: number;
  cycleTarget?: number;
  cycleNumber?: number;
  /** Number of wheels per cycle (one progress segment per wheel). */
  wheels?: number;
  /** Inline primary action: scan a new sack code. Set `false` to hide. */
  onScan?: (() => void) | false;
  className?: string;
}

/** Soft white circles that decorate every v2 gradient hero card. */
export function HeroDecor() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute -end-10 -top-12 size-[180px] rounded-full bg-white/24" />
      <span aria-hidden className="pointer-events-none absolute -bottom-14 -start-8 size-[120px] rounded-full bg-white/12" />
    </>
  );
}

/**
 * Loyalty home hero (redesign v2). Gradient card, radius 28: cycle chip, one 56px number,
 * one progress segment per wheel, a "next wheel" line, and the scan button inside the card.
 * Figma: `Points Hero` (Default / Near Milestone / Cycle Complete × Direction).
 */
export function PointsHero({ balance, cyclePoints, cycleTarget = 200, cycleNumber, wheels = 3, onScan, className }: PointsHeroProps) {
  const t = useT();
  const { locale } = useLocale();
  const shown = useCountUp(balance);
  const step = cycleTarget / wheels;
  const pts = Math.min(cyclePoints, cycleTarget);
  const nextStop = Math.min(cycleTarget, Math.round(Math.ceil((cyclePoints + 1) / step) * step));
  const remaining = Math.max(0, nextStop - cyclePoints);
  const complete = cyclePoints >= cycleTarget;
  const unlocked = Math.min(wheels, Math.floor(cyclePoints / step));
  const ordinals = locale === 'ar' ? ['الأولى', 'التانية', 'التالتة', 'الرابعة'] : ['1st', '2nd', '3rd', '4th'];
  const message = complete
    ? locale === 'ar' ? 'خلصت الدورة! العجلات كلها جاهزة' : 'Cycle complete! All wheels are ready'
    : locale === 'ar' ? `باقي ${remaining} نقطة وتفتح العجلة ${ordinals[unlocked]}` : `${remaining} points to unlock the ${ordinals[unlocked]} wheel`;
  return (
    <section aria-label={t('loyalty/your-points')} className={cn('relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] bg-gradient-brand p-[22px] shadow-raised', className)}>
      <HeroDecor />
      <div className="relative flex items-center justify-between">
        <span className="type-body-sm font-bold">{t('loyalty/your-points')}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/64 px-3 py-1 type-caption-md font-bold">
          <Disc3 className="size-4" />{t('loyalty/cycle')}
          <span className="aq-num font-medium">{cycleNumber ?? `${unlocked}/${wheels}`}</span>
        </span>
      </div>
      <div className="relative flex items-baseline gap-2">
        <span className="aq-num type-display-number" aria-live="polite">{formatNumber(shown, locale)}</span>
        <span className="type-body-md font-bold">{t('loyalty/points')}</span>
      </div>
      <div className="relative flex gap-1.5" role="progressbar" aria-label={t('loyalty/cycle')} aria-valuenow={pts} aria-valuemin={0} aria-valuemax={cycleTarget}>
        {Array.from({ length: wheels }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, (pts - i * step) / step));
          return (
            <span key={i} className="h-2 flex-1 overflow-hidden rounded-[5px] bg-black/12">
              <span className="block h-full rounded-[5px] bg-inverse transition-[width] duration-500" style={{ width: `${fill * 100}%` }} />
            </span>
          );
        })}
      </div>
      <div className="relative flex items-center gap-2 rounded-full bg-white/64 px-3 py-2">
        <Disc3 aria-hidden className="size-[18px] shrink-0" />
        <span className={cn('type-body-sm', remaining <= 30 && !complete && 'font-bold')}>{message}</span>
      </div>
      {onScan !== false && (
        <button
          type="button"
          onClick={onScan || undefined}
          className="relative flex h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-inverse px-4 type-button-lg text-fg-inverse outline-none transition active:scale-[0.98] focus-visible:focus-ring"
        >
          <ScanLine className="size-[22px]" />
          {locale === 'ar' ? 'امسح كود شكارة جديدة' : 'Scan a new sack code'}
        </button>
      )}
    </section>
  );
}

/** "+4" earn / "−200" spend pill. Figma: `Points Chip` (Earn / Spend). */
export function PointsChip({ points, className }: { points: number; className?: string }) {
  const earn = points >= 0;
  return (
    <span dir="ltr" className={cn('aq-num inline-flex h-7 items-center gap-1 rounded-full px-3 type-number-sm font-bold', earn ? 'bg-accent text-fg-on-accent animate-[aq-pop_300ms]' : 'bg-inverse text-fg-inverse', className)}>
      {earn ? `+${points}` : `−${Math.abs(points)}`}
    </span>
  );
}

export type WheelState = 'played' | 'ready' | 'locked';

export interface WheelCardProps {
  state: WheelState;
  index: number;
  /** Locked: points left until this wheel opens. */
  pointsRemaining?: number;
  /** Locked: progress toward this wheel, 0–1. */
  progress?: number;
  onPress?: () => void;
  className?: string;
}

/**
 * One of the 3 wheels in a cycle (redesign v2). Played = green check, Ready = pale gold card with a
 * gradient wheel and an ink "Play now" pill (the only pressable state), Locked = lock + mini progress.
 * Figma: `Wheel Card` (Played / Ready / Locked).
 */
export function WheelCard({ state, index, pointsRemaining, progress, onPress, className }: WheelCardProps) {
  const t = useT();
  const { locale } = useLocale();
  const isReady = state === 'ready';
  const Comp = isReady ? 'button' : 'div';
  return (
    <Comp
      type={isReady ? 'button' : undefined}
      onClick={isReady ? onPress : undefined}
      className={cn(
        'flex min-w-0 flex-1 flex-col items-center gap-2 rounded-[20px] border px-3 pb-3.5 pt-4 text-center shadow-card',
        isReady ? 'cursor-pointer border-accent-border bg-accent-pale outline-none transition active:scale-95 focus-visible:focus-ring' : 'border-line-subtle bg-surface',
        className,
      )}
    >
      <span className={cn('relative grid size-[52px] place-items-center rounded-full [&_svg]:size-6',
        state === 'played' && 'bg-status-positive-soft text-status-positive-solid',
        isReady && 'bg-gradient-brand shadow-raised',
        state === 'locked' && 'bg-subtle text-icon-secondary')}
      >
        {isReady && <span aria-hidden className="absolute inset-0 rounded-full bg-accent/40 animate-[aq-pulse-ring_1.6s_ease-out_infinite]" />}
        {state === 'played' ? <Check strokeWidth={2.5} /> : state === 'locked' ? <Lock /> : <Disc3 className="relative animate-spin [animation-duration:3s]" />}
      </span>
      <span className={cn('type-title-md font-bold', state === 'played' ? 'text-fg-secondary' : state === 'locked' ? 'text-fg-muted' : 'text-fg-primary')}>
        {t('loyalty/wheel')} <span className="aq-num">{index}</span>
      </span>
      {state === 'played' && <span className="rounded-full bg-status-positive-soft px-3 py-1 type-caption-md font-bold text-fg-positive">{locale === 'ar' ? 'تم اللعب ✓' : 'Played ✓'}</span>}
      {isReady && <span className="rounded-full bg-inverse px-3 py-1.5 type-caption-md font-bold text-fg-inverse">{locale === 'ar' ? 'العب الآن' : 'Play now'}</span>}
      {state === 'locked' && (
        <>
          <span aria-hidden className="h-1.5 w-full max-w-[85px] overflow-hidden rounded-full bg-line-subtle">
            <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.round((progress ?? 0.5) * 100)}%` }} />
          </span>
          <span className="aq-num type-caption-md text-fg-secondary">
            {pointsRemaining !== undefined ? (locale === 'ar' ? `باقي ${pointsRemaining} نقطة` : `${pointsRemaining} pts left`) : t('status/locked')}
          </span>
        </>
      )}
    </Comp>
  );
}

/** Product + points chip (بادي 50 كيلو +4). Figma: `Product Chip`. */
export function ProductChip({ product = '50', points, className }: { product?: '50' | '100'; points?: number; className?: string }) {
  const t = useT();
  return (
    <span className={cn('inline-flex h-9 items-center gap-2 rounded-full bg-accent-pale ps-2 pe-3 type-body-sm font-bold text-fg-primary', className)}>
      <span className="grid size-6 place-items-center rounded-full bg-accent text-fg-on-accent"><Gift className="size-3.5" /></span>
      {t(product === '50' ? 'loyalty/product-50' : 'loyalty/product-100')}
      {points !== undefined && <span dir="ltr" className="aq-num text-fg-link">+{points}</span>}
    </span>
  );
}
