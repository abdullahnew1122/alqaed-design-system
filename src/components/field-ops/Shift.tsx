import { useEffect, useState } from 'react';
import { Play, Square, Pause, Route } from 'lucide-react';
import { Switch as AriaSwitch } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { useT, useLocale } from '../../i18n';
import { Button } from '../actions/Button';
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

/** Work timer on the field-rep home. Hidden for the General Manager. Figma: `Shift Card` (Off / On / Paused). */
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
  return (
    <section className={cn('flex flex-col gap-5 rounded-xl bg-hero-bg p-6 text-hero-fg', className)}>
      <div className="flex items-center justify-between">
        <span className="type-body-md font-bold">{t('kpi/visits-today')}</span>
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 type-caption-md font-bold', state === 'on' ? 'bg-status-positive-solid text-white' : 'bg-white/15')}>
          <span className={cn('size-2 rounded-full', state === 'on' ? 'bg-white animate-pulse' : state === 'paused' ? 'bg-status-warning-solid' : 'bg-white/50')} />
          {state === 'on' ? t('status/online') : state === 'paused' ? (locale === 'ar' ? 'استراحة' : 'Paused') : t('status/offline')}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="aq-num type-display-number">{visits}</span>
        <span className="aq-num type-body-lg font-bold text-hero-accent">/ {target}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1 rounded-lg bg-white/10 p-3">
          <span className="type-caption-md opacity-75">{t('kpi/work-time')}</span>
          <span className="aq-num type-number-md" aria-live="off">{formatDuration(secs)}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-lg bg-white/10 p-3">
          <span className="flex items-center gap-1 type-caption-md opacity-75"><Route className="size-3.5" />{t('kpi/distance')}</span>
          <span className="aq-num type-number-md">{distanceKm.toFixed(1)} <span className="type-caption-md">{t('unit/km')}</span></span>
        </div>
      </div>
      {state === 'off'
        ? <Button fullWidth startContent={<Play className="size-4" />} onPress={onStart}>{t('action/start-shift')}</Button>
        : <Button fullWidth variant="destructive" startContent={state === 'paused' ? <Pause className="size-4" /> : <Square className="size-4" />} onPress={onEnd}>{t('action/end-shift')}</Button>}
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
