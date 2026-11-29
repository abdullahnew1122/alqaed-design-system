import { useEffect, useState, type ReactNode } from 'react';
import { Play, Pause } from 'lucide-react';
import { HeroDecor } from '../loyalty/Points';
import { Switch as AriaSwitch } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { useT, useLocale } from '../../i18n';
import { Spinner } from '../actions/Spinner';

const pad = (n: number) => String(n).padStart(2, '0');
export const formatDuration = (s: number) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

export interface ShiftCardProps {
  state: 'off' | 'on' | 'paused';
  /** Seconds already worked today. Ticks while `on`. */
  elapsed?: number;
  distanceKm?: number;
  visits?: number;
  target?: number;
  onStart?: () => void;
  onEnd?: () => void;
  className?: string;
}

/**
 * Work timer on the field-rep home (redesign v2): gradient card, radius 28, status chip, one big
 * timer, two glass stat tiles and the start / end button inside the card.
 * Hidden for the General Manager. Figma: `Shift Card` (Off / On / Paused × Direction).
 */
export function ShiftCard({ state, elapsed = 0, distanceKm = 0, visits = 0, target = 12, onStart, onEnd, className }: ShiftCardProps) {
  const t = useT();
  const { locale } = useLocale();
  const [secs, setSecs] = useState(elapsed);
  useEffect(() => setSecs(elapsed), [elapsed]);
  useEffect(() => {
    if (state !== 'on') return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [state]);
  const stat = (label: string, value: ReactNode) => (
    <div className="flex flex-1 flex-col gap-0.5 rounded-lg border border-white/64 bg-white/24 px-3.5 py-3">
      <span className="type-caption-md">{label}</span>
      <span className="aq-num type-number-md font-bold">{value}</span>
    </div>
  );
  return (
    <section aria-label={t('kpi/work-time')} className={cn('relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] bg-gradient-brand p-[22px] shadow-raised', className)}>
      <HeroDecor />
      <div className="relative flex items-center justify-between">
        <span className="type-body-sm font-bold">{t('kpi/work-time')}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/64 px-2.5 py-1 type-caption-md font-bold">
          <span className={cn('size-2 rounded-full', state === 'on' ? 'bg-presence-online ring-2 ring-status-positive-soft' : state === 'paused' ? 'bg-presence-idle' : 'bg-presence-offline')} />
          {state === 'on' ? t('status/online') : state === 'paused' ? (locale === 'ar' ? 'استراحة' : 'Paused') : t('status/offline')}
        </span>
      </div>
      <span className="aq-num relative type-display-number" aria-live="off">{formatDuration(secs)}</span>
      <div className="relative flex gap-2.5">
        {stat(t('kpi/visits-today'), <span dir="ltr">{visits} / {target}</span>)}
        {stat(t('kpi/distance'), <span dir="ltr">{distanceKm.toFixed(1)} km</span>)}
      </div>
      {state === 'off' ? (
        <button type="button" onClick={onStart} className="relative flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-inverse type-button-md text-fg-inverse outline-none transition active:scale-[0.98] focus-visible:focus-ring">
          <Play className="size-4 fill-current" />{t('action/start-shift')}
        </button>
      ) : (
        <button type="button" onClick={onEnd} className="relative flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-surface type-button-md text-fg-primary outline-none transition active:scale-[0.98] focus-visible:focus-ring">
          {state === 'paused' ? <Pause className="size-4" /> : null}{t('action/end-shift')}
        </button>
      )}
    </section>
  );
}

export interface OnlineToggleProps { state: 'online' | 'offline' | 'syncing'; onChange?: (online: boolean) => void; className?: string }

/** Header pill to go online/offline. Figma: `Online Toggle` (Online / Offline / Syncing). */
export function OnlineToggle({ state, onChange, className }: OnlineToggleProps) {
  const t = useT();
  return (
    <AriaSwitch
      isSelected={state !== 'offline'}
      isDisabled={state === 'syncing'}
      onChange={onChange}
      className={cn('group inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3 type-button-sm outline-none transition data-focus-visible:focus-ring',
        state === 'online' && 'border-status-positive-border bg-status-positive-soft text-fg-positive',
        state === 'offline' && 'border-line-default bg-surface text-fg-secondary',
        state === 'syncing' && 'border-status-info-border bg-status-info-soft text-fg-info', className)}
    >
      {state === 'syncing' ? <Spinner size="sm" tone="current" /> : <span className={cn('size-2.5 rounded-full', state === 'online' ? 'bg-presence-online' : 'bg-presence-offline')} />}
      {t(`status/${state}`)}
    </AriaSwitch>
  );
}
