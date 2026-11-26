import { type ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';
import { CheckCircle2, Clock3, Info, XCircle, Circle, Star } from 'lucide-react';
import { useT } from '../../i18n';

export const badge = tv({
  base: 'inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-full font-bold [&_svg]:shrink-0',
  variants: {
    color: { neutral: '', accent: '', positive: '', warning: '', negative: '', info: '' },
    variant: { soft: '', solid: '', outline: 'border bg-surface' },
    size: { sm: 'h-6 px-2.5 type-caption-md [&_svg]:size-3', md: 'h-7 px-3 type-body-sm [&_svg]:size-3.5' },
  },
  compoundVariants: [
    { color: 'neutral', variant: 'soft', class: 'bg-status-neutral-soft text-fg-secondary' },
    { color: 'neutral', variant: 'solid', class: 'bg-status-neutral-solid text-fg-on-dark' },
    { color: 'neutral', variant: 'outline', class: 'border-status-neutral-border text-fg-secondary' },
    { color: 'accent', variant: 'soft', class: 'bg-accent-pale text-fg-link' },
    { color: 'accent', variant: 'solid', class: 'bg-accent text-fg-on-accent' },
    { color: 'accent', variant: 'outline', class: 'border-accent-border text-fg-link' },
    { color: 'positive', variant: 'soft', class: 'bg-status-positive-soft text-fg-positive' },
    { color: 'positive', variant: 'solid', class: 'bg-status-positive-solid text-status-positive-on-solid' },
    { color: 'positive', variant: 'outline', class: 'border-status-positive-border text-fg-positive' },
    { color: 'warning', variant: 'soft', class: 'bg-status-warning-soft text-fg-warning' },
    { color: 'warning', variant: 'solid', class: 'bg-status-warning-solid text-status-warning-on-solid' },
    { color: 'warning', variant: 'outline', class: 'border-status-warning-border text-fg-warning' },
    { color: 'negative', variant: 'soft', class: 'bg-status-negative-soft text-fg-negative' },
    { color: 'negative', variant: 'solid', class: 'bg-status-negative-solid text-status-negative-on-solid' },
    { color: 'negative', variant: 'outline', class: 'border-status-negative-border text-fg-negative' },
    { color: 'info', variant: 'soft', class: 'bg-status-info-soft text-fg-info' },
    { color: 'info', variant: 'solid', class: 'bg-status-info-solid text-status-info-on-solid' },
    { color: 'info', variant: 'outline', class: 'border-status-info-border text-fg-info' },
  ],
  defaultVariants: { color: 'neutral', variant: 'soft', size: 'md' },
});

const defaultIcons = { neutral: Circle, accent: Star, positive: CheckCircle2, warning: Clock3, negative: XCircle, info: Info };

export interface BadgeProps extends VariantProps<typeof badge> {
  children: ReactNode;
  /** `true` uses the default icon for the color; pass a node to override; `false` hides it. Every status badge should carry an icon, not color alone. */
  icon?: ReactNode | boolean;
  className?: string;
}

/** Status label. Figma: `Badge` (Color × Variant × Size, Show icon). */
export function Badge({ color = 'neutral', variant, size, icon = true, className, children }: BadgeProps) {
  const Icon = defaultIcons[color ?? 'neutral'];
  return (
    <span className={badge({ color, variant, size, className })}>
      {icon === true ? <Icon aria-hidden /> : icon || null}
      {children}
    </span>
  );
}

export type MerchantStatusValue = 'registered' | 'pending' | 'coded';

/** Merchant lifecycle: registered (grey) → pending coding (orange) → coded/loyalty (gold). Figma: `Merchant Status`. */
export function MerchantStatus({ status, size = 'md', className }: { status: MerchantStatusValue; size?: 'sm' | 'md'; className?: string }) {
  const t = useT();
  const map = {
    registered: { cls: 'bg-merchant-registered-soft text-fg-secondary', Icon: Circle },
    pending: { cls: 'bg-merchant-pending-soft text-fg-warning', Icon: Clock3 },
    coded: { cls: 'bg-merchant-coded-soft text-fg-link', Icon: Star },
  }[status];
  return (
    <span className={badge({ size, className: [map.cls, className] })}>
      <map.Icon aria-hidden className={status === 'coded' ? 'fill-current' : ''} />
      {t(`status/${status}`)}
    </span>
  );
}

export interface CountBadgeProps {
  /** Omit for a dot. */
  count?: number;
  max?: number;
  children?: ReactNode;
  className?: string;
  'aria-label'?: string;
}

/** Dot or number on top of an icon/avatar (99+). Figma: `Count Badge` (Dot / Count / Max). */
export function CountBadge({ count, max = 99, children, className, ...rest }: CountBadgeProps) {
  const label = count === undefined ? '' : count > max ? `${max}+` : String(count);
  const el = (
    <span
      role="img"
      aria-label={rest['aria-label'] ?? (count !== undefined ? label : 'new')}
      className={[
        'aq-num inline-grid place-items-center rounded-full bg-status-negative-solid font-bold text-status-negative-on-solid ring-2 ring-surface',
        count === undefined ? 'size-2.5' : 'h-5 min-w-5 px-1.5 text-[11px] leading-none',
        children ? 'absolute -top-1 -end-1' : '',
        className ?? '',
      ].join(' ')}
    >
      {label}
    </span>
  );
  if (!children) return el;
  return <span className="relative inline-flex">{children}{el}</span>;
}
