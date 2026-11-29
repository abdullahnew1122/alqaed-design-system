import { type ReactNode } from 'react';
import { ChevronLeft, Gift } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useLocale } from '../../i18n';
import { HeroDecor } from '../loyalty/Points';

export interface ShortcutProps {
  icon: ReactNode;
  label: ReactNode;
  /** Red dot for something new. */
  badge?: boolean;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}

/** Home shortcut tile: 56px white icon tile + label. Use 4 per row. Figma: `Shortcut`. */
export function Shortcut({ icon, label, badge, onPress, isDisabled, className }: ShortcutProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      disabled={isDisabled}
      className={cn('group flex w-20 cursor-pointer flex-col items-center gap-2 py-1 outline-none disabled:cursor-not-allowed disabled:opacity-40', className)}
    >
      <span className="relative grid size-14 place-items-center rounded-[18px] border border-line-subtle bg-surface text-icon-primary shadow-card transition group-active:scale-95 group-focus-visible:focus-ring [&_svg]:size-6">
        {icon}
        {badge && <span aria-hidden className="absolute end-2.5 top-2.5 size-2.5 rounded-full bg-status-negative-solid ring-2 ring-surface" />}
      </span>
      <span className="type-caption-md font-bold text-fg-primary">{label}</span>
    </button>
  );
}

/** Row of 4 shortcuts spread across the width. */
export function ShortcutRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex justify-between', className)}>{children}</div>;
}

export interface QuickActionProps { icon: ReactNode; label: ReactNode; hint?: ReactNode; count?: number; onPress?: () => void; className?: string }

/** Larger field-app shortcut tile with a hint line and optional count. Figma: `Quick Action`. */
export function QuickAction({ icon, label, hint, count, onPress, className }: QuickActionProps) {
  return (
    <button type="button" onClick={onPress} className={cn('relative flex cursor-pointer flex-col items-start gap-2 rounded-[20px] border border-line-subtle bg-surface p-4 text-start shadow-card outline-none transition active:scale-[0.98] focus-visible:focus-ring', className)}>
      <span className="grid size-11 place-items-center rounded-[14px] bg-accent-pale text-icon-accent [&_svg]:size-6">{icon}</span>
      <span className="type-body-md font-bold text-fg-primary">{label}</span>
      {hint && <span className="type-caption-md text-fg-secondary">{hint}</span>}
      {count !== undefined && <span className="aq-num absolute end-3 top-3 grid h-6 min-w-6 place-items-center rounded-full bg-status-negative-solid px-1.5 type-caption-md font-bold text-status-negative-on-solid">{count}</span>}
    </button>
  );
}

export interface SummaryHeroProps {
  title: ReactNode;
  value: number | string;
  unit?: ReactNode;
  /** Chip on the top end, e.g. "Today". */
  chip?: ReactNode;
  /** 0–1 progress toward the target. */
  progress?: number;
  note?: ReactNode;
  actionLabel?: ReactNode;
  actionIcon?: ReactNode;
  onAction?: () => void;
  className?: string;
}

/**
 * Role home hero for supervisors, managers and the GM: one headline metric, progress toward the
 * target, a short note and the single most important next action inline. Figma: `Summary Hero`.
 */
export function SummaryHero({ title, value, unit, chip, progress, note, actionLabel, actionIcon, onAction, className }: SummaryHeroProps) {
  return (
    <section className={cn('relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] bg-gradient-brand p-[22px] shadow-raised', className)}>
      <HeroDecor />
      <div className="relative flex items-center justify-between gap-2">
        <span className="type-body-md font-bold">{title}</span>
        {chip && <span className="rounded-full hero-chip px-2.5 py-1 type-caption-md font-bold">{chip}</span>}
      </div>
      <div className="relative flex items-baseline gap-2">
        <span className="aq-num type-display-number">{value}</span>
        {unit && <span className="type-title-md font-bold">{unit}</span>}
      </div>
      {progress !== undefined && (
        <span className="relative h-2 overflow-hidden rounded-[5px] bg-current/15" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={typeof title === 'string' ? title : 'progress'}>
          <span className="block h-full rounded-[5px] bg-current" style={{ width: `${Math.min(1, progress) * 100}%` }} />
        </span>
      )}
      {note && <p className="relative type-body-sm">{note}</p>}
      {actionLabel && (
        <button type="button" onClick={onAction} className="relative flex h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-inverse px-4 type-button-lg text-fg-inverse outline-none transition active:scale-[0.98] focus-visible:focus-ring [&_svg]:size-5">
          {actionIcon}{actionLabel}{!actionIcon && <ChevronLeft className="ltr:rotate-180" />}
        </button>
      )}
    </section>
  );
}

export interface ChallengeCardProps {
  title?: ReactNode;
  body?: ReactNode;
  current: number;
  target: number;
  icon?: ReactNode;
  className?: string;
}

/** Weekly challenge on the loyalty home: text, segmented progress and a reward icon tile. */
export function ChallengeCard({ title, body, current, target, icon, className }: ChallengeCardProps) {
  const { locale } = useLocale();
  const done = current >= target;
  return (
    <section className={cn('flex items-start gap-3.5 rounded-[20px] border border-line-subtle bg-surface p-4 shadow-card', className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className="type-title-md font-bold text-fg-primary">{title ?? (locale === 'ar' ? 'تحدي الأسبوع' : 'Weekly challenge')}</h3>
        <p className="type-body-sm text-fg-secondary">{body ?? (locale === 'ar' ? `امسح ${target} شكاير قبل الخميس وخد لفة زيادة` : `Scan ${target} sacks before Thursday for a bonus spin`)}</p>
        <div className="mt-1 flex items-center gap-2" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={target} aria-label={typeof title === 'string' ? title : 'challenge'}>
          <div className="flex flex-1 gap-1">
            {Array.from({ length: target }).map((_, i) => (
              <span key={i} className={cn('h-2 flex-1 rounded-full', i < current ? 'bg-accent' : 'bg-control-track')} />
            ))}
          </div>
          <span dir="ltr" className="aq-num shrink-0 type-caption-md font-bold text-fg-secondary">{Math.min(current, target)}/{target}</span>
        </div>
        {done && <span className="type-caption-md font-bold text-fg-positive">{locale === 'ar' ? 'خلصت التحدي! اللفة الزيادة مستنياك' : 'Challenge done! Your bonus spin is ready'}</span>}
      </div>
      <span className="grid size-[52px] shrink-0 place-items-center rounded-lg bg-accent-pale text-icon-accent [&_svg]:size-[26px]">{icon ?? <Gift />}</span>
    </section>
  );
}
