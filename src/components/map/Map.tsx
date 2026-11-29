import { type ReactNode, type CSSProperties } from 'react';
import { Star, Store, Navigation, Plus, Minus, Layers, LocateFixed, Map as MapIcon, List } from 'lucide-react';
import { ToggleButtonGroup, ToggleButton } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { useT, sx } from '../../i18n';
import { Avatar } from '../data-display/Avatar';

export type PinKind = 'merchant-registered' | 'merchant-pending' | 'merchant-coded' | 'employee-marketing' | 'employee-sales' | 'me';

export interface MapPinProps { kind: PinKind; isSelected?: boolean; label?: string; name?: string; onPress?: () => void; className?: string; style?: CSSProperties }

/** Map marker with semantic colors (Figma `map/*` tokens). 44px touch area. Figma: `Map Pin` (Kind × Selected). */
export function MapPin({ kind, isSelected, label, name, onPress, className, style }: MapPinProps) {
  const size = isSelected ? 'size-12' : 'size-10';
  const body = {
    'merchant-registered': 'bg-map-pin-merchant-registered border-map-pin-merchant-registered-stroke text-map-pin-merchant-registered-stroke',
    'merchant-pending': 'bg-merchant-pending border-white text-white',
    'merchant-coded': 'bg-map-pin-merchant-coded border-map-pin-merchant-coded text-map-pin-merchant-coded-mark',
    'employee-marketing': 'bg-map-pin-marketing border-neutral-900 text-neutral-900',
    'employee-sales': 'bg-map-pin-sales border-green-700 text-white',
    me: '',
  }[kind];
  if (kind === 'me') {
    return (
      <span aria-label={label ?? 'me'} role="img" className={cn('relative grid size-11 place-items-center', className)} style={style}>
        <span className="absolute size-10 rounded-full bg-map-pin-me/25 animate-[aq-pulse-ring_2s_ease-out_infinite]" />
        <span className="size-4 rounded-full border-[3px] border-white bg-map-pin-me shadow-raised" />
      </span>
    );
  }
  const isEmployee = kind.startsWith('employee');
  return (
    <button type="button" onClick={onPress} aria-pressed={isSelected} className={cn('group relative flex cursor-pointer flex-col items-center outline-none', className)} style={style}>
      <span className={cn('grid place-items-center rounded-full border-[2.5px] shadow-raised transition-all duration-150 group-focus-visible:focus-ring [&_svg]:size-5', size, body, isSelected && 'ring-4 ring-accent-soft')}>
        {isEmployee ? <Avatar aria-hidden name={name ?? sx('أ م')} size="sm" className="size-full bg-transparent text-current" /> : kind === 'merchant-coded' ? <Star className="fill-current" /> : <Store />}
      </span>
      <span className="sr-only">{label ?? (isEmployee && name ? name : kind)}</span>
      <span className={cn('-mt-1 size-2.5 rotate-45 border-b-[2.5px] border-e-[2.5px]', body)} />
    </button>
  );
}

/** Grouped pins with count. Figma: `Pin Cluster` (sm / md / lg). */
export function PinCluster({ count, size = 'md', onPress }: { count: number; size?: 'sm' | 'md' | 'lg'; onPress?: () => void }) {
  return (
    <button type="button" onClick={onPress} aria-label={`${count}`} className={cn('aq-num grid cursor-pointer place-items-center rounded-full bg-inverse font-bold text-fg-inverse shadow-raised outline-none ring-4 ring-inverse/20 focus-visible:focus-ring',
      { sm: 'size-9 text-xs', md: 'size-12 text-sm', lg: 'size-16 text-base' }[size])}>
      {count}
    </button>
  );
}

/** Online / idle / offline (grey, never red). Figma: `Presence Dot` (Status × Label). */
export function PresenceDot({ status, showLabel, lastSeen }: { status: 'online' | 'idle' | 'offline'; showLabel?: boolean; lastSeen?: string }) {
  const t = useT();
  return (
    <span className="inline-flex items-center gap-1.5 type-caption-md text-fg-secondary">
      <span aria-label={status} role="img" className={cn('size-2.5 rounded-full', { online: 'bg-presence-online', idle: 'bg-presence-idle', offline: 'bg-presence-offline' }[status])} />
      {showLabel && <span>{status === 'idle' ? 'Idle' : t(`status/${status}`)}{lastSeen && <span className="aq-num"> · {lastSeen}</span>}</span>}
    </span>
  );
}

export interface MapViewProps { children?: ReactNode; height?: number | string; className?: string }

/** Stylised token-driven map canvas (mock provider for Storybook; the app plugs in Google/Mapbox). Figma: `Map View`. */
export function MapView({ children, height = 520, className }: MapViewProps) {
  return (
    <div className={cn('relative w-full overflow-hidden rounded-xl bg-map-base', className)} style={{ height }}>
      <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 390 520" preserveAspectRatio="xMidYMid slice">
        <path d="M-20 380 C 80 340, 160 420, 260 370 S 420 330, 420 330 L420 520 L-20 520 Z" fill="var(--aq-map-water)" />
        <rect x={30} y={40} width={110} height={80} rx={16} fill="var(--aq-map-park)" />
        <rect x={250} y={190} width={110} height={70} rx={16} fill="var(--aq-map-park)" />
        <g stroke="var(--aq-map-road)" fill="none" strokeLinecap="round">
          <path d="M-10 160 L400 140" strokeWidth={16} />
          <path d="M180 -10 L210 530" strokeWidth={14} />
          <path d="M-10 280 C 120 300, 260 240, 400 270" strokeWidth={10} />
          <path d="M60 -10 L90 340" strokeWidth={7} />
          <path d="M300 -10 L320 330" strokeWidth={7} />
        </g>
      </svg>
      {children}
    </div>
  );
}

/** Recenter / layers / zoom stack. Figma: `Map Controls`. */
export function MapControls({ className }: { className?: string }) {
  const btn = 'grid size-11 cursor-pointer place-items-center bg-surface text-icon-primary outline-none hover:bg-subtle focus-visible:focus-ring [&_svg]:size-5';
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex flex-col overflow-hidden rounded-lg shadow-raised">
        <button type="button" aria-label="Zoom in" className={btn}><Plus /></button>
        <span className="h-px bg-line-default" />
        <button type="button" aria-label="Zoom out" className={btn}><Minus /></button>
      </div>
      <button type="button" aria-label="Layers" className={cn(btn, 'rounded-lg shadow-raised')}><Layers /></button>
      <button type="button" aria-label="Recenter" className={cn(btn, 'rounded-lg shadow-raised text-map-pin-me')}><LocateFixed /></button>
    </div>
  );
}

/** Explains pin colors. Figma: `Map Legend`. */
export function MapLegend({ className }: { className?: string }) {
  const t = useT();
  const rows: [string, string][] = [
    ['bg-map-pin-merchant-registered border-2 border-map-pin-merchant-registered-stroke', t('status/registered')],
    ['bg-merchant-pending', t('status/pending')],
    ['bg-map-pin-merchant-coded', t('status/coded')],
    ['bg-map-pin-marketing', t('tab/marketing')],
    ['bg-map-pin-sales', t('tab/sales')],
  ];
  return (
    <div className={cn('flex flex-col gap-2 rounded-lg bg-surface p-3 shadow-raised', className)}>
      {rows.map(([c, l]) => <span key={l} className="flex items-center gap-2 type-caption-md"><span className={cn('size-3.5 rounded-full', c)} />{l}</span>)}
    </div>
  );
}

/** 1 / 5 / 10 / 20 km chips. Figma: `Radius Filter`. */
export function RadiusFilter({ value = 5, onChange, className }: { value?: number; onChange?: (v: number) => void; className?: string }) {
  const t = useT();
  return (
    <ToggleButtonGroup aria-label={t('kpi/distance')} selectionMode="single" disallowEmptySelection selectedKeys={[String(value)]} onSelectionChange={(k) => onChange?.(Number([...k][0]))} className={cn('flex gap-2', className)}>
      {[1, 5, 10, 20].map((km) => (
        <ToggleButton key={km} id={String(km)} className="aq-num h-9 cursor-pointer rounded-full border border-line-default bg-surface px-4 type-button-sm text-fg-primary shadow-card outline-none data-selected:border-transparent data-selected:bg-inverse data-selected:text-fg-inverse data-focus-visible:focus-ring">
          {km} {t('unit/km')}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

/** Switch between map and list. Figma: `Map List Toggle`. */
export function MapListToggle({ view = 'map', onChange, className }: { view?: 'map' | 'list'; onChange?: (v: 'map' | 'list') => void; className?: string }) {
  const t = useT();
  const item = 'flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 type-button-sm text-fg-secondary outline-none data-selected:bg-inverse data-selected:text-fg-inverse data-focus-visible:focus-ring [&_svg]:size-4';
  return (
    <ToggleButtonGroup aria-label="view" selectionMode="single" disallowEmptySelection selectedKeys={[view]} onSelectionChange={(k) => onChange?.([...k][0] as 'map' | 'list')} className={cn('inline-flex gap-1 rounded-full bg-surface p-1 shadow-raised', className)}>
      <ToggleButton id="map" className={item}><MapIcon />{t('tab/map')}</ToggleButton>
      <ToggleButton id="list" className={item}><List />{t('tab/list')}</ToggleButton>
    </ToggleButtonGroup>
  );
}

export interface EmployeeTrackCardProps { name?: string; role?: string; presence: 'online' | 'offline'; visits?: number; lastSeen?: string; className?: string }

/** Employee summary in the map sheet. Figma: `Employee Track Card`. */
export function EmployeeTrackCard({ name, role, presence, visits = 6, lastSeen = '10:30', className }: EmployeeTrackCardProps) {
  const t = useT();
  return (
    <div className={cn('flex items-center gap-3 rounded-xl bg-surface p-4 shadow-card', className)}>
      <Avatar name={name ?? t('sample/person')} presence={presence} size="lg" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate type-body-md font-bold">{name ?? t('sample/person')}</span>
        <span className="type-caption-md text-fg-secondary">{role ?? t('role/promoter')}</span>
        <PresenceDot status={presence} showLabel lastSeen={presence === 'offline' ? lastSeen : undefined} />
      </div>
      <div className="flex flex-col items-center rounded-lg bg-accent-pale px-3 py-2">
        <span className="aq-num type-number-md">{visits}</span>
        <span className="type-caption-sm text-fg-secondary">{t('nav/visits')}</span>
      </div>
      <button type="button" aria-label="Navigate" className="grid size-10 cursor-pointer place-items-center rounded-full bg-muted outline-none focus-visible:focus-ring"><Navigation className="size-4" /></button>
    </div>
  );
}
