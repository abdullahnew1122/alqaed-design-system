import { type ReactNode } from 'react';
import { MapPin, Phone, Store, MoreVertical, Navigation, Tractor, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { MerchantStatus, Badge, type MerchantStatusValue } from '../data-display/Badge';
import { IconButton } from '../actions/IconButton';
import { Button } from '../actions/Button';

export type MerchantType = 't2' | 't3' | 'farm';

export interface MerchantCardProps {
  name?: string;
  type?: MerchantType;
  status: MerchantStatusValue;
  address?: string;
  distanceKm?: number;
  onPress?: () => void;
  className?: string;
}

const typeIcon = (type: MerchantType) => (type === 'farm' ? <Tractor /> : <Store />);

/** Merchant in lists and map sheets. Status colors follow map semantics. Figma: `Merchant Card` (Registered / Pending / Coded). */
export function MerchantCard({ name, type = 't2', status, address, distanceKm, onPress, className }: MerchantCardProps) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={onPress}
      className={cn('flex w-full cursor-pointer items-center gap-3 rounded-xl bg-surface p-4 text-start outline-none transition hover:shadow-card active:scale-[0.99] focus-visible:focus-ring', className)}
    >
      <span className={cn('grid size-12 shrink-0 place-items-center rounded-lg [&_svg]:size-6', {
        registered: 'bg-merchant-registered-soft text-merchant-registered', pending: 'bg-merchant-pending-soft text-merchant-pending', coded: 'bg-merchant-coded-soft text-merchant-coded',
      }[status])}>{typeIcon(type)}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="truncate type-body-md font-bold">{name ?? t('sample/merchant')}</span>
          <Badge size="sm" icon={false} variant="outline">{t(`merchant/${type}`)}</Badge>
        </div>
        <span className="flex items-center gap-1 truncate type-caption-md text-fg-secondary">
          <MapPin className="size-3.5 shrink-0" />{address ?? t('sample/address')}
          {distanceKm !== undefined && <span className="aq-num"> · {distanceKm} {t('unit/km')}</span>}
        </span>
        <MerchantStatus status={status} size="sm" />
      </div>
      <ChevronRight className="size-5 shrink-0 text-icon-muted rtl-mirror" />
    </button>
  );
}

export interface MerchantHeaderProps { name?: string; type?: MerchantType; status: MerchantStatusValue; phone?: string; actions?: ReactNode; className?: string }

/** Merchant details hero: photo/avatar, name, type and quick actions (gated by role). Figma: `Merchant Header`. */
export function MerchantHeader({ name, type = 't2', status, phone = '01012345678', actions, className }: MerchantHeaderProps) {
  const t = useT();
  return (
    <div className={cn('flex flex-col gap-4 rounded-xl bg-surface p-6', className)}>
      <div className="flex items-start gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-accent-pale text-icon-accent [&_svg]:size-8">{typeIcon(type)}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h2 className="type-title-lg">{name ?? t('sample/merchant')}</h2>
          <div className="flex flex-wrap items-center gap-2">
            <Badge size="sm" icon={false} variant="outline">{t(`merchant/${type}`)}</Badge>
            <MerchantStatus status={status} size="sm" />
          </div>
          <span className="flex items-center gap-1 type-caption-md text-fg-secondary"><Phone className="size-3.5" /><bdi dir="ltr" className="aq-num">+20 {phone.slice(1)}</bdi></span>
        </div>
        <IconButton aria-label="More" size="sm"><MoreVertical /></IconButton>
      </div>
      <div className="flex gap-2">
        {actions ?? (
          <>
            <Button size="sm" variant="secondary" startContent={<Navigation className="size-4" />} className="flex-1">{t('field/location')}</Button>
            {status === 'registered' && <Button size="sm" className="flex-1">{t('action/request-coding')}</Button>}
          </>
        )}
      </div>
    </div>
  );
}
