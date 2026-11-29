import { useState } from 'react';
import { CheckCircle2, Clock3, AlertTriangle, RotateCw, Check, X, ImagePlus, Loader2, LocateFixed, MapPinOff, MapPin, Store } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, useLocale, sx } from '../../i18n';
import { Button } from '../actions/Button';
import { MerchantStatus } from '../data-display/Badge';
import { TextArea } from '../forms/TextArea';
import { Spinner } from '../actions/Spinner';

export interface VisitCardProps { merchant?: string; time?: string; sync: 'synced' | 'pending' | 'failed'; onRetry?: () => void; className?: string }

/** Logged visit with sync state (offline-first). Figma: `Visit Card` (Synced / Pending / Failed). */
export function VisitCard({ merchant, time = '10:30', sync, onRetry, className }: VisitCardProps) {
  const t = useT();
  const s = {
    synced: { icon: <CheckCircle2 className="size-4 text-status-positive-solid" />, text: t('status/success') },
    pending: { icon: <Clock3 className="size-4 text-status-warning-solid" />, text: t('status/syncing') },
    failed: { icon: <AlertTriangle className="size-4 text-status-negative-solid" />, text: t('status/error') },
  }[sync];
  return (
    <div className={cn('flex items-center gap-3 rounded-xl bg-surface p-4', className)}>
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted text-icon-primary"><Store className="size-5" /></span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate type-body-md font-bold">{merchant ?? t('sample/merchant')}</span>
        <span className="flex items-center gap-1.5 type-caption-md text-fg-secondary"><span className="aq-num">{time}</span> · {s.icon}{s.text}</span>
      </div>
      {sync === 'failed' && <Button size="sm" variant="secondary" startContent={<RotateCw className="size-4" />} onPress={onRetry}>{t('action/retry')}</Button>}
    </div>
  );
}

export interface CodingRequestCardProps {
  merchant?: string;
  requestedBy?: string;
  status: 'pending' | 'approved' | 'rejected';
  date?: string;
  onApprove?: () => void;
  onReject?: () => void;
  className?: string;
}

/** Approval queue item for supervisors/managers. Figma: `Coding Request Card` (Pending / Approved / Rejected). */
export function CodingRequestCard({ merchant, requestedBy, status, date = '26/11', onApprove, onReject, className }: CodingRequestCardProps) {
  const t = useT();
  return (
    <div className={cn('flex flex-col gap-4 rounded-xl bg-surface p-4', status === 'pending' && 'border-s-4 border-status-warning-solid', className)}>
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-merchant-pending-soft text-merchant-pending"><Store className="size-5" /></span>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate type-body-md font-bold">{merchant ?? t('sample/merchant')}</span>
          <span className="type-caption-md text-fg-secondary">{requestedBy ?? t('role/promoter')} · <span className="aq-num">{date}</span></span>
        </div>
        {status === 'pending' ? <MerchantStatus status="pending" size="sm" /> : (
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 type-caption-md font-bold', status === 'approved' ? 'bg-status-positive-soft text-fg-positive' : 'bg-status-negative-soft text-fg-negative')}>
            {status === 'approved' ? <Check className="size-3.5" /> : <X className="size-3.5" />}{t(`status/${status}`)}
          </span>
        )}
      </div>
      {status === 'pending' && (
        <div className="flex gap-2">
          <Button size="sm" variant="destructive" className="flex-1" onPress={onReject}>{t('action/reject')}</Button>
          <Button size="sm" className="flex-1" onPress={onApprove}>{t('action/approve')}</Button>
        </div>
      )}
    </div>
  );
}

export interface ApprovalBarProps { onApprove?: () => void; onReject?: (reason: string) => void; isSubmitting?: boolean; className?: string }

/** Sticky approve / reject bar. Rejection requires a reason. Figma: `Approval Bar` (Idle / Submitting). */
export function ApprovalBar({ onApprove, onReject, isSubmitting, className }: ApprovalBarProps) {
  const t = useT();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('');
  return (
    <div className={cn('flex flex-col gap-3 border-t border-line-subtle bg-surface p-4 shadow-sheet', className)}>
      {rejecting && <TextArea label={t('field/reject-reason')} isRequired value={reason} onChange={setReason} rows={2} maxLength={200} autoFocus />}
      <div className="flex gap-3">
        {rejecting ? (
          <>
            <Button variant="secondary" className="flex-1" onPress={() => setRejecting(false)}>{t('action/cancel')}</Button>
            <Button variant="destructive" className="flex-1" isDisabled={!reason.trim()} isLoading={isSubmitting} onPress={() => onReject?.(reason)}>{t('action/reject')}</Button>
          </>
        ) : (
          <>
            <Button variant="destructive" className="flex-1" isDisabled={isSubmitting} onPress={() => setRejecting(true)}>{t('action/reject')}</Button>
            <Button className="flex-[2]" isLoading={isSubmitting} onPress={onApprove}>{t('action/approve')}</Button>
          </>
        )}
      </div>
    </div>
  );
}

export interface PhotoTileProps { state: 'empty' | 'uploading' | 'uploaded' | 'failed'; src?: string; progress?: number; onPress?: () => void; className?: string }

/** Shop photo slot. Figma: `Photo Tile` (Empty / Uploading / Uploaded / Failed). */
export function PhotoTile({ state, src, progress = 60, onPress, className }: PhotoTileProps) {
  const t = useT();
  const { locale } = useLocale();
  return (
    <button
      type="button"
      onClick={onPress}
      className={cn('relative grid aspect-square w-24 cursor-pointer place-items-center overflow-hidden rounded-lg outline-none focus-visible:focus-ring',
        state === 'empty' && 'border-2 border-dashed border-line-strong bg-subtle text-icon-secondary hover:border-accent',
        state === 'failed' && 'border-2 border-status-negative-solid bg-status-negative-soft text-status-negative-solid',
        (state === 'uploading' || state === 'uploaded') && 'bg-muted', className)}
    >
      {(state === 'uploading' || state === 'uploaded') && <span className="sr-only">{locale === 'ar' ? (state === 'uploading' ? 'جاري رفع الصورة' : sx('تم رفع الصورة')) : (state === 'uploading' ? 'Uploading photo' : 'Photo uploaded')}</span>}
      {(state === 'uploaded' || state === 'uploading') && (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--aq-gold-200),var(--aq-green-200))]" style={src ? { backgroundImage: `url(${src})`, backgroundSize: 'cover' } : undefined} />
      )}
      {state === 'empty' && <span className="flex flex-col items-center gap-1 type-caption-sm"><ImagePlus className="size-6" />{t('action/add-photo')}</span>}
      {state === 'uploading' && (
        <span className="relative flex flex-col items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-white">
          <Loader2 className="size-5 animate-spin" /><span className="aq-num text-[11px]">{progress}%</span>
        </span>
      )}
      {state === 'uploaded' && <span className="absolute end-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-status-positive-solid text-white"><Check className="size-3.5" /></span>}
      {state === 'failed' && <span className="flex flex-col items-center gap-1 type-caption-sm font-bold"><RotateCw className="size-5" />{t('action/retry')}</span>}
    </button>
  );
}

export interface LocationFieldProps { state: 'locating' | 'located' | 'denied'; address?: string; accuracyM?: number; onUseLocation?: () => void; className?: string }

/** GPS-filled location with mini map. Figma: `Location Field` (Locating / Located / Denied). */
export function LocationField({ state, address, accuracyM = 8, onUseLocation, className }: LocationFieldProps) {
  const t = useT();
  const { locale } = useLocale();
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <span className="type-body-sm font-bold">{t('field/location')}</span>
      <div className={cn('flex flex-col overflow-hidden rounded-lg border', state === 'denied' ? 'border-status-negative-border' : 'border-line-default')}>
        <div className="relative h-28 bg-map-base">
          <svg aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 300 112">
            <path d="M0 70 Q80 50 150 72 T300 60" stroke="var(--aq-map-road)" strokeWidth={10} fill="none" />
            <path d="M120 0 L140 112" stroke="var(--aq-map-road)" strokeWidth={7} fill="none" />
            <rect x={210} y={10} width={70} height={36} rx={8} fill="var(--aq-map-park)" />
          </svg>
          {state === 'located' && <MapPin className="absolute start-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-full fill-accent text-fg-primary" />}
          {state === 'locating' && <span className="absolute inset-0 grid place-items-center"><span className="size-6 rounded-full bg-map-pin-me/30 animate-[aq-pulse-ring_1.2s_infinite]" /></span>}
          {state === 'denied' && <span className="absolute inset-0 grid place-items-center bg-surface/60"><MapPinOff className="size-8 text-status-negative-solid" /></span>}
        </div>
        <div className="flex items-center gap-3 bg-surface p-3">
          <span className="flex min-w-0 flex-1 flex-col">
            {state === 'locating' && <span className="flex items-center gap-2 type-body-sm text-fg-secondary"><Spinner size="sm" tone="neutral" />{t('state/loading')}</span>}
            {state === 'located' && (
              <>
                <span className="truncate type-body-sm font-bold">{address ?? t('sample/address')}</span>
                <span className="type-caption-md text-fg-secondary">{locale === 'ar' ? 'الدقة' : 'Accuracy'} <span className="aq-num">±{accuracyM}m</span></span>
              </>
            )}
            {state === 'denied' && <span className="type-body-sm font-bold text-fg-negative">{t('state/permission-location')}</span>}
          </span>
          <Button size="sm" variant={state === 'denied' ? 'primary' : 'secondary'} startContent={<LocateFixed className="size-4" />} onPress={onUseLocation}>
            {state === 'denied' ? t('action/open-settings') : t('action/use-location')}
          </Button>
        </div>
      </div>
    </div>
  );
}

export interface TimelineItemProps { state: 'done' | 'current' | 'upcoming'; title: string; time?: string; isLast?: boolean }

/** Merchant lifecycle timeline. Figma: `Timeline Item` (Done / Current / Upcoming). */
export function TimelineItem({ state, title, time, isLast }: TimelineItemProps) {
  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className={cn('grid size-6 shrink-0 place-items-center rounded-full', {
          done: 'bg-accent text-fg-on-accent', current: 'border-2 border-accent bg-surface', upcoming: 'border-2 border-line-default bg-surface',
        }[state])}>
          {state === 'done' && <Check className="size-3.5" strokeWidth={3} />}
          {state === 'current' && <span className="size-2 rounded-full bg-accent" />}
        </span>
        {!isLast && <span className={cn('w-0.5 flex-1', state === 'done' ? 'bg-accent' : 'bg-line-default')} />}
      </div>
      <div className="flex flex-col pb-6">
        <span className={cn('type-body-md', state === 'upcoming' ? 'text-fg-muted' : 'font-bold')}>{title}</span>
        {time && <span className="aq-num type-caption-md text-fg-secondary">{time}</span>}
      </div>
    </li>
  );
}

export function Timeline({ items, className }: { items: Omit<TimelineItemProps, 'isLast'>[]; className?: string }) {
  return <ol className={className}>{items.map((it, i) => <TimelineItem key={i} {...it} isLast={i === items.length - 1} />)}</ol>;
}
