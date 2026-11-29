import { type ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus, Crown, Gift, FileCheck2, Coins, Info, SlidersHorizontal, ChevronDown, Users, Store } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, useLocale, formatNumber, sx } from '../../i18n';
import { Avatar } from '../data-display/Avatar';
import { PresenceDot } from '../map/Map';

export interface KPICardProps { label: ReactNode; value: number; delta?: number; suffix?: string; target?: number; spark?: number[]; icon?: ReactNode; className?: string }

/**
 * Metric tile (redesign v2): white card radius 24, tinted icon tile and delta chip on top, a 40px
 * number, label, and a sparkline. Delta carries an arrow and sign, not color alone.
 * Figma: `KPI Card` (Up / Down / Neutral × Direction).
 */
export function KPICard({ label, value, delta, suffix, target, spark = [3, 5, 4, 6, 5, 8, 7, 9], icon, className }: KPICardProps) {
  const { locale } = useLocale();
  const dir = delta === undefined || delta === 0 ? 'neutral' : delta > 0 ? 'up' : 'down';
  const max = Math.max(...spark); const min = Math.min(...spark);
  const pts = spark.map((v, i) => `${(i / (spark.length - 1)) * 100},${24 - ((v - min) / (max - min || 1)) * 20}`).join(' ');
  return (
    <div className={cn('flex flex-col gap-2 rounded-[24px] bg-surface p-4 shadow-card', className)}>
      <div className="flex items-center justify-between">
        <span className="grid size-8 place-items-center rounded-md bg-accent-pale text-icon-accent [&_svg]:size-4">{icon ?? <Store />}</span>
        {delta !== undefined && (
          <span dir="ltr" className={cn('aq-num inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 type-caption-md font-medium',
            dir === 'up' && 'bg-status-positive-soft text-fg-positive', dir === 'down' && 'bg-status-negative-soft text-fg-negative', dir === 'neutral' && 'bg-muted text-fg-secondary')}>
            {dir === 'up' ? <TrendingUp className="size-3" /> : dir === 'down' ? <TrendingDown className="size-3" /> : <Minus className="size-3" />}
            {delta > 0 ? '+' : ''}{delta}%
          </span>
        )}
      </div>
      <span dir="ltr" className="aq-num self-start type-number-xl font-extrabold text-fg-primary">
        {formatNumber(value, locale)}{suffix && <span className="type-number-md text-fg-secondary">{suffix}</span>}
        {target !== undefined && <span className="type-number-md text-fg-muted">/{formatNumber(target, locale)}</span>}
      </span>
      <span className="type-body-sm text-fg-secondary">{label}</span>
      <svg aria-hidden viewBox="0 0 100 26" preserveAspectRatio="none" className="h-[22px] w-full overflow-visible"><polyline points={pts} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className={dir === 'down' ? 'stroke-status-negative-solid' : 'stroke-status-positive-solid'} /></svg>
    </div>
  );
}

export interface ChartCardProps { title: ReactNode; type?: 'bar' | 'line' | 'donut'; data?: { label: string; value: number }[]; className?: string }

/** Simple charts with a screen-reader table. Figma: `Chart Card` (Bar / Line / Donut). */
export function ChartCard({ title, type = 'bar', data, className }: ChartCardProps) {
  const { locale } = useLocale();
  const days = locale === 'ar' ? [sx('سبت'), sx('أحد'), sx('اتنين'), sx('تلات'), sx('أربع'), sx('خميس'), sx('جمعة')] : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const d = data ?? days.map((l, i) => ({ label: l, value: [12, 18, 9, 22, 16, 25, 14][i] }));
  const max = Math.max(...d.map((x) => x.value));
  const palette = ['var(--aq-accent-solid)', 'var(--aq-neutral-900)', 'var(--aq-green-500)', 'var(--aq-orange-500)', 'var(--aq-blue-500)'];
  return (
    <figure className={cn('flex flex-col gap-4 rounded-xl bg-surface p-5', className)}>
      <figcaption className="type-title-md">{title}</figcaption>
      <div aria-hidden className="h-44">
        {type === 'bar' && (
          <div className="flex h-full items-end gap-2">
            {d.map((x) => (
              <div key={x.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="aq-num type-caption-sm text-fg-muted">{x.value}</span>
                <div className="w-full rounded-t-md bg-accent transition-[height] duration-500" style={{ height: `${(x.value / max) * 120}px` }} />
                <span className="type-caption-sm text-fg-secondary">{x.label}</span>
              </div>
            ))}
          </div>
        )}
        {type === 'line' && (
          <svg viewBox="0 0 300 160" className="size-full" preserveAspectRatio="none">
            {[40, 80, 120].map((y) => <line key={y} x1={0} x2={300} y1={y} y2={y} className="stroke-line-subtle" />)}
            <polygon fill="var(--aq-accent-pale)" points={`0,160 ${d.map((x, i) => `${(i / (d.length - 1)) * 300},${150 - (x.value / max) * 130}`).join(' ')} 300,160`} />
            <polyline fill="none" strokeWidth={3} className="stroke-accent" strokeLinejoin="round" points={d.map((x, i) => `${(i / (d.length - 1)) * 300},${150 - (x.value / max) * 130}`).join(' ')} />
          </svg>
        )}
        {type === 'donut' && (() => {
          const items = data ?? [{ label: 'T2', value: 45 }, { label: 'T3', value: 35 }, { label: locale === 'ar' ? 'مزرعة' : 'Farm', value: 20 }];
          const total = items.reduce((a, b) => a + b.value, 0); let acc = 0; const C = 2 * Math.PI * 54;
          return (
            <div className="flex h-full items-center gap-6">
              <svg viewBox="0 0 140 140" className="h-full -rotate-90">
                {items.map((x, i) => { const len = (x.value / total) * C; const el = <circle key={x.label} cx={70} cy={70} r={54} fill="none" strokeWidth={22} stroke={palette[i % palette.length]} strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-acc} />; acc += len; return el; })}
              </svg>
              <ul className="flex flex-col gap-2">
                {items.map((x, i) => <li key={x.label} className="flex items-center gap-2 type-body-sm"><span className="size-3 rounded-full" style={{ background: palette[i % palette.length] }} />{x.label}<span className="aq-num font-bold">{Math.round((x.value / total) * 100)}%</span></li>)}
              </ul>
            </div>
          );
        })()}
      </div>
      <table className="sr-only"><tbody>{d.map((x) => <tr key={x.label}><th>{x.label}</th><td>{x.value}</td></tr>)}</tbody></table>
    </figure>
  );
}

export interface TeamMemberRowProps { name?: string; role?: string; presence: 'online' | 'offline'; kpi?: number; kpiLabel?: string; onPress?: () => void }

/** Team list row with presence and a small KPI. Figma: `Team Member Row`. */
export function TeamMemberRow({ name, role, presence, kpi = 8, kpiLabel, onPress }: TeamMemberRowProps) {
  const t = useT();
  return (
    <button type="button" onClick={onPress} className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-3 text-start outline-none hover:bg-hover focus-visible:focus-ring">
      <Avatar name={name ?? t('sample/person')} presence={presence} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate type-body-md font-bold">{name ?? t('sample/person')}</span>
        <span className="flex items-center gap-2 type-caption-md text-fg-secondary">{role ?? t('role/promoter')} · <PresenceDot status={presence} showLabel /></span>
      </span>
      <span className="flex flex-col items-end">
        <span className="aq-num type-number-md">{kpi}</span>
        <span className="type-caption-sm text-fg-muted">{kpiLabel ?? t('nav/visits')}</span>
      </span>
    </button>
  );
}

export interface LeaderboardRowProps { rank: number; name?: string; score: number; isMe?: boolean }

/** Ranked row; top 3 get medals. Figma: `Leaderboard Row` (1 / 2 / 3 / Other). */
export function LeaderboardRow({ rank, name, score, isMe }: LeaderboardRowProps) {
  const t = useT();
  const medal = { 1: 'bg-gradient-brand', 2: 'bg-neutral-300 text-neutral-900', 3: 'bg-gold-700 text-white' }[rank as 1 | 2 | 3];
  return (
    <div className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5', isMe ? 'bg-accent-pale' : rank <= 3 ? 'bg-surface' : '')}>
      <span className={cn('aq-num grid size-8 shrink-0 place-items-center rounded-full type-number-sm font-bold', medal ?? 'bg-muted text-fg-secondary')}>{rank === 1 ? <Crown className="size-4" /> : rank}</span>
      <Avatar name={name ?? t('sample/person')} size="sm" />
      <span className="flex-1 truncate type-body-md font-bold">{name ?? t('sample/person')}</span>
      <span className="aq-num type-number-sm font-bold">{score}</span>
    </div>
  );
}

export type NotificationType = 'coding' | 'gift' | 'points' | 'system';

export interface NotificationItemProps { type: NotificationType; title: string; body?: string; time?: string; isRead?: boolean; onPress?: () => void }

/** Figma: `Notification Item` (Coding / Gift / Points / System × Read). */
export function NotificationItem({ type, title, body, time = '10:30', isRead, onPress }: NotificationItemProps) {
  const cfg = {
    coding: { icon: <FileCheck2 />, tone: 'bg-status-warning-soft text-status-warning-solid' },
    gift: { icon: <Gift />, tone: 'bg-accent-pale text-icon-accent' },
    points: { icon: <Coins />, tone: 'bg-status-positive-soft text-status-positive-solid' },
    system: { icon: <Info />, tone: 'bg-status-info-soft text-status-info-solid' },
  }[type];
  return (
    <button type="button" onClick={onPress} className={cn('relative flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-start outline-none hover:bg-hover focus-visible:focus-ring', !isRead && 'bg-accent-pale/40')}>
      <span className={cn('grid size-10 shrink-0 place-items-center rounded-full [&_svg]:size-5', cfg.tone)}>{cfg.icon}</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={cn('type-body-md', !isRead && 'font-bold')}>{title}</span>
        {body && <span className="line-clamp-2 type-body-sm text-fg-secondary">{body}</span>}
        <span className="aq-num type-caption-md text-fg-muted">{time}</span>
      </span>
      {!isRead && <span aria-label="unread" className="mt-2 size-2.5 shrink-0 rounded-full bg-accent" />}
    </button>
  );
}

/** Filter trigger + active chips. Figma: `Filter Bar` (None / Some). */
export function FilterBar({ active = [], onOpen, className }: { active?: string[]; onOpen?: () => void; className?: string }) {
  const t = useT();
  return (
    <div className={cn('flex items-center gap-2 overflow-x-auto', className)}>
      <button type="button" onClick={onOpen} className={cn('flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 type-button-sm outline-none focus-visible:focus-ring', active.length ? 'border-transparent bg-inverse text-fg-inverse' : 'border-line-default bg-surface')}>
        <SlidersHorizontal className="size-4" />{t('action/filter')}
        {active.length > 0 && <span className="aq-num grid size-5 place-items-center rounded-full bg-accent text-[11px] text-fg-on-accent">{active.length}</span>}
      </button>
      {active.map((a) => <span key={a} className="flex h-9 shrink-0 items-center rounded-full bg-accent-pale px-3.5 type-button-sm text-fg-link">{a}</span>)}
    </div>
  );
}

/** Manager picks a team/supervisor scope. Figma: `Scope Switcher`. */
export function ScopeSwitcher({ label, value, className }: { label?: string; value?: string; className?: string }) {
  const t = useT();
  return (
    <button type="button" className={cn('flex h-12 w-full cursor-pointer items-center gap-3 rounded-full bg-surface px-4 text-start outline-none shadow-card focus-visible:focus-ring', className)}>
      <Users className="size-5 text-icon-accent" />
      <span className="flex flex-1 flex-col leading-tight">
        <span className="type-caption-sm text-fg-muted">{label ?? t('nav/team')}</span>
        <span className="type-body-sm font-bold">{value ?? t('role/marketing-supervisor')}</span>
      </span>
      <ChevronDown className="size-5 text-icon-secondary" />
    </button>
  );
}

/** Pending requests header with count. Figma: `Queue Header`. */
export function QueueHeader({ count, title, className }: { count: number; title?: string; className?: string }) {
  const t = useT();
  return (
    <div className={cn('flex items-center gap-3 rounded-xl bg-hero-bg p-4 text-hero-fg', className)}>
      <span className="grid size-11 place-items-center rounded-full bg-white/15"><FileCheck2 className="size-5" /></span>
      <span className="flex-1 type-title-md">{title ?? t('nav/requests')}</span>
      <span className="aq-num grid h-9 min-w-9 place-items-center rounded-full bg-hero-accent px-2 type-number-sm font-bold text-hero-bg">{count}</span>
    </div>
  );
}
