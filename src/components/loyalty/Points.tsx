import { Sparkles, Gift, Lock, Check, Disc3 } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useCountUp } from '../../lib/useCountUp';
import { formatNumber, useLocale, useT } from '../../i18n';
import { ProgressBar } from '../feedback/Progress';

export interface PointsHeroProps {
  balance: number;
  /** Points inside the current 200-point cycle. */
  cyclePoints: number;
  cycleTarget?: number;
  cycleNumber?: number;
  /** Number of wheels per cycle (marks on the track). */
  wheels?: number;
  className?: string;
}

/**
 * Loyalty home hero — the brand moment. Brand gradient, one Outfit 800 number, one progress track
 * with wheel stops and one sentence. Figma: `Points Hero` (Default / Near Milestone / Cycle Complete).
 */
export function PointsHero({ balance, cyclePoints, cycleTarget = 200, cycleNumber = 7, wheels = 3, className }: PointsHeroProps) {
  const t = useT();
  const { locale } = useLocale();
  const shown = useCountUp(balance);
  const step = cycleTarget / wheels;
  const nextStop = Math.min(cycleTarget, Math.round(Math.ceil((cyclePoints + 1) / step) * step));
  const remaining = Math.max(0, nextStop - cyclePoints);
  const complete = cyclePoints >= cycleTarget;
  const unlocked = Math.min(wheels, Math.floor(cyclePoints / step));
  const ordinals = locale === 'ar' ? ['الأولى', 'التانية', 'التالتة', 'الرابعة'] : ['1st', '2nd', '3rd', '4th'];
  const message = complete
    ? locale === 'ar' ? 'خلصت الدورة! العجلات كلها جاهزة' : 'Cycle complete! All wheels are ready'
    : locale === 'ar' ? `باقي ${remaining} نقطة وتفتح العجلة ${ordinals[unlocked]}` : `${remaining} points to unlock the ${ordinals[unlocked]} wheel`;
  return (
    <section aria-label={t('loyalty/your-points')} className={cn('relative flex flex-col gap-4 overflow-hidden rounded-xl bg-gradient-brand p-6 shadow-card', className)}>
      <Sparkles aria-hidden className="absolute -end-4 -top-4 size-28 opacity-15" />
      <div className="flex items-center justify-between">
        <span className="type-body-md font-bold">{t('loyalty/your-points')}</span>
        <span className="aq-num inline-flex items-center gap-1 rounded-full bg-black/10 px-3 py-1 type-caption-md font-bold">
          <Disc3 className="size-3.5" />{t('loyalty/cycle')} {cycleNumber}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="aq-num type-display-number" aria-live="polite">{formatNumber(shown, locale)}</span>
        <span className="type-body-lg font-bold">{t('loyalty/points')}</span>
      </div>
      <div className="flex flex-col gap-2">
        <ProgressBar value={Math.min(cyclePoints, cycleTarget)} maxValue={cycleTarget} type="segmented" segments={wheels} tone="on-hero" label={t('loyalty/cycle')} isLabelHidden />
        <div className="flex items-center justify-between gap-2">
          <span className={cn('type-body-sm', remaining <= 20 && !complete && 'font-bold')}>{message}</span>
          <span className="aq-num shrink-0 type-caption-md font-bold opacity-80">{formatNumber(Math.min(cyclePoints, cycleTarget), locale)}/{cycleTarget}</span>
        </div>
      </div>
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

export interface WheelCardProps { state: WheelState; index: number; pointsRemaining?: number; onPress?: () => void; className?: string }

/** One of the 3 wheels in a cycle. Only Ready is pressable; Locked shows points remaining. Figma: `Wheel Card`. */
export function WheelCard({ state, index, pointsRemaining, onPress, className }: WheelCardProps) {
  const t = useT();
  const { locale } = useLocale();
  const isReady = state === 'ready';
  const Comp = isReady ? 'button' : 'div';
  return (
    <Comp
      type={isReady ? 'button' : undefined}
      onClick={isReady ? onPress : undefined}
      className={cn(
        'flex w-24 flex-col items-center gap-2 rounded-lg p-3 text-center',
        state === 'played' && 'bg-muted text-fg-secondary',
        isReady && 'cursor-pointer bg-gradient-brand shadow-raised outline-none transition active:scale-95 focus-visible:focus-ring',
        state === 'locked' && 'border border-dashed border-line-strong bg-surface text-fg-muted',
        className,
      )}
    >
      <span className={cn('relative grid size-11 place-items-center rounded-full [&_svg]:size-5', isReady ? 'bg-black text-accent' : 'bg-surface')}>
        {isReady && <span aria-hidden className="absolute inset-0 rounded-full bg-black/40 animate-[aq-pulse-ring_1.6s_ease-out_infinite]" />}
        {state === 'played' ? <Check /> : state === 'locked' ? <Lock /> : <Disc3 className="animate-spin [animation-duration:3s]" />}
      </span>
      <span className="type-caption-md font-bold">{t('loyalty/wheel')} <span className="aq-num">{index}</span></span>
      <span className="type-caption-sm">
        {state === 'locked' && pointsRemaining !== undefined
          ? <span className="aq-num">{locale === 'ar' ? `باقي ${pointsRemaining}` : `${pointsRemaining} left`}</span>
          : t(`status/${state}`)}
      </span>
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
