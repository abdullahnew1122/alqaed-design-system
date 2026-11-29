import { useMemo, Children, type ReactNode } from 'react';
import { Gift, ScanLine, Disc3, RefreshCw, QrCode, Clock3, XCircle, PartyPopper, Unlock } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, useLocale } from '../../i18n';
import { Badge } from '../data-display/Badge';
import { Button } from '../actions/Button';

export type TransactionType = 'earn' | 'redeem' | 'gift' | 'pending-sync';

export interface TransactionRowProps { type: TransactionType; title?: string; subtitle?: string; points: number; date?: string; className?: string }

/**
 * Points history row (redesign v2): tinted 44px icon tile, title, product and date lines, and a
 * tinted value chip. Rows have no background; put them in a `GroupList` card.
 * Figma: `Transaction Row` (Earn / Redeem / Gift / Pending Sync × Direction).
 */
export function TransactionRow({ type, title, subtitle, points, date, className }: TransactionRowProps) {
  const t = useT();
  const { locale } = useLocale();
  const cfg = {
    earn: { icon: <ScanLine />, tone: 'bg-status-positive-soft text-status-positive-solid', chip: 'bg-status-positive-soft text-fg-positive', title: t('loyalty/earned'), value: `+${Math.abs(points)}` },
    redeem: { icon: <Disc3 />, tone: 'bg-accent-pale text-icon-accent', chip: 'bg-accent-pale text-fg-link', title: locale === 'ar' ? 'لفة عجلة' : 'Wheel spin', value: `−${Math.abs(points)}` },
    gift: { icon: <Gift />, tone: 'bg-accent-pale text-icon-accent', chip: 'bg-accent-pale text-fg-link', title: t('loyalty/redeemed'), value: t('loyalty/gift-name') },
    'pending-sync': { icon: <RefreshCw />, tone: 'bg-status-warning-soft text-status-warning-solid', chip: 'bg-status-warning-soft text-fg-warning', title: t('status/syncing'), value: `+${Math.abs(points)}` },
  }[type];
  return (
    <div className={cn('flex min-h-[88px] items-center gap-3 px-3.5 py-3', className)}>
      <span className={cn('grid size-11 shrink-0 place-items-center rounded-[14px] [&_svg]:size-5', cfg.tone)}>{cfg.icon}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate type-body-md font-bold">{title ?? cfg.title}</span>
        <span className="truncate type-caption-md text-fg-secondary">{subtitle ?? t('loyalty/product-50')}</span>
        {date && <span className="aq-num type-caption-md font-medium text-fg-muted">{date}</span>}
      </div>
      <span dir={type === 'gift' ? undefined : 'ltr'} className={cn('aq-num shrink-0 rounded-full px-2.5 py-1 type-body-sm font-medium', cfg.chip)}>{cfg.value}</span>
    </div>
  );
}

/** White rounded card that groups consecutive list rows with inset dividers (v2 "Group list"). */
export function GroupList({ children, className, 'aria-label': label }: { children: ReactNode; className?: string; 'aria-label'?: string }) {
  return (
    <div role="list" aria-label={label} className={cn('flex flex-col overflow-hidden rounded-[20px] border border-line-subtle bg-surface py-1 shadow-card [&>*+*]:border-t [&>*+*]:border-line-subtle', className)}>
      {Children.toArray(children).map((c, i) => <div role="listitem" key={i}>{c}</div>)}
    </div>
  );
}

export type GiftStatus = 'available' | 'pending' | 'redeemed' | 'expired';

export interface GiftCardProps { name?: string; status: GiftStatus; date?: string; onPress?: () => void; className?: string }

/** Gift in the rewards list. Redeemed/expired are not pressable. Figma: `Gift Card`. */
export function GiftCard({ name, status, date, onPress, className }: GiftCardProps) {
  const t = useT();
  const pressable = status === 'available' || status === 'pending';
  const badge = {
    available: <Badge color="accent" size="sm">{t('status/available')}</Badge>,
    pending: <Badge color="warning" size="sm">{t('status/pending')}</Badge>,
    redeemed: <Badge color="positive" size="sm">{t('status/redeemed')}</Badge>,
    expired: <Badge color="neutral" size="sm">{t('status/expired')}</Badge>,
  }[status];
  const Comp = pressable ? 'button' : 'div';
  return (
    <Comp
      type={pressable ? 'button' : undefined}
      onClick={pressable ? onPress : undefined}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl p-4 text-start',
        status === 'available' ? 'bg-accent-pale' : 'bg-surface',
        pressable && 'cursor-pointer outline-none transition active:scale-[0.99] focus-visible:focus-ring',
        status === 'expired' && 'opacity-60',
        className,
      )}
    >
      <span className={cn('grid size-12 shrink-0 place-items-center rounded-lg [&_svg]:size-6', status === 'available' ? 'bg-accent text-icon-on-accent' : 'bg-muted text-icon-secondary')}><Gift /></span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate type-body-md font-bold">{name ?? t('loyalty/gift-name')}</span>
        {badge}
      </div>
      {pressable && <QrCode className="size-6 shrink-0 text-icon-primary" />}
      {date && !pressable && <span className="aq-num type-caption-md text-fg-muted">{date}</span>}
    </Comp>
  );
}

/** Deterministic pseudo-QR so stories are stable (real app renders the server code). */
export function FakeQR({ value, size = 168, dim }: { value: string; size?: number; dim?: boolean }) {
  const cells = useMemo(() => {
    let h = 2166136261;
    for (const c of value) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const n = 25; const out: boolean[] = [];
    for (let i = 0; i < n * n; i++) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; out.push((h >>> 0) % 100 < 48); }
    return { n, out };
  }, [value]);
  const { n, out } = cells;
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const finderOn = (x: number, y: number) => { const lx = x % (n - 7) === x ? x : x - (n - 7); const ly = y % (n - 7) === y ? y : y - (n - 7); const m = Math.max(Math.abs(lx - 3), Math.abs(ly - 3)); return m !== 2; };
  const s = size / n;
  return (
    <svg role="img" aria-label={`QR ${value}`} width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={dim ? 'opacity-25' : ''}>
      <rect width={size} height={size} fill="#fff" />
      {out.map((on, i) => {
        const x = i % n; const y = Math.floor(i / n);
        const fill = finder(x, y) ? finderOn(x, y) : on;
        return fill ? <rect key={i} x={x * s} y={y * s} width={s + 0.3} height={s + 0.3} fill="#141210" /> : null;
      })}
    </svg>
  );
}

export interface GiftQRProps { code?: string; state?: 'active' | 'expired'; expiresIn?: string; className?: string }

/** Shown to the employee who scans it to deliver the gift. Figma: `Gift QR` (Active / Expired). */
export function GiftQR({ code = 'AQ-4821', state = 'active', expiresIn = '04:59', className }: GiftQRProps) {
  const t = useT();
  return (
    <div className={cn('flex w-[280px] flex-col items-center gap-4 rounded-xl bg-surface p-6 text-center shadow-modal', className)}>
      <h3 className="type-title-lg">{t('loyalty/gift-name')}</h3>
      <div className="rounded-lg border border-line-default bg-white p-3"><FakeQR value={code} dim={state === 'expired'} /></div>
      <span className="aq-num type-number-lg tracking-widest" dir="ltr">{code}</span>
      {state === 'active'
        ? <span className="inline-flex items-center gap-1.5 type-body-sm text-fg-secondary"><Clock3 className="size-4" /><span className="aq-num">{expiresIn}</span></span>
        : <Badge color="negative" size="sm" icon={<XCircle />}>{t('status/expired')}</Badge>}
    </div>
  );
}

export interface CelebrationProps { type?: 'win' | 'unlocked'; prize?: string; onAction?: () => void; className?: string }

/** Full-bleed celebration with confetti (loyalty only). Figma: `Celebration` (Win / Unlocked). */
export function Celebration({ type = 'win', prize, onAction, className }: CelebrationProps) {
  const t = useT();
  const { locale } = useLocale();
  const confetti = Array.from({ length: 22 }, (_, i) => i);
  return (
    <div className={cn('relative flex w-full max-w-[358px] flex-col items-center gap-3 overflow-hidden rounded-xl bg-gradient-brand px-6 py-10 text-center', className)}>
      {confetti.map((i) => (
        <span key={i} aria-hidden className="absolute top-0 h-3 w-1.5 rounded-sm" style={{
          insetInlineStart: `${(i * 37) % 100}%`, background: ['#141210', '#fff', '#d03238', '#0e7a43'][i % 4],
          animation: `aq-confetti ${1.6 + (i % 5) * 0.3}s ${(i % 7) * 0.15}s ease-in infinite`,
        }} />
      ))}
      <span className="grid size-20 place-items-center rounded-full bg-black text-accent animate-[aq-pop_400ms] [&_svg]:size-10">{type === 'win' ? <PartyPopper /> : <Unlock />}</span>
      <h2 className="type-display-lg">{type === 'win' ? t('loyalty/congrats') : locale === 'ar' ? 'العجلة جاهزة!' : 'Wheel unlocked!'}</h2>
      <p className="type-body-lg font-bold">{type === 'win' ? prize ?? t('loyalty/gift-name') : t('action/spin')}</p>
      <Button variant="outline" className="mt-2 border-transparent bg-inverse text-fg-inverse" onPress={onAction}>
        {type === 'win' ? t('action/redeem') : t('action/spin')}
      </Button>
    </div>
  );
}
