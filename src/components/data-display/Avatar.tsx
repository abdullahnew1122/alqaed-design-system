import { type ReactNode } from 'react';
import { User } from 'lucide-react';
import { tv, type VariantProps } from 'tailwind-variants';
import { cn } from '../../lib/cn';

const avatar = tv({
  base: 'relative inline-grid shrink-0 place-items-center rounded-full bg-accent-soft font-bold text-fg-primary select-none',
  variants: {
    size: {
      xs: 'size-6 text-[10px] [&_svg]:size-3.5',
      sm: 'size-8 type-caption-md [&_svg]:size-4',
      md: 'size-10 type-body-sm [&_svg]:size-5',
      lg: 'size-14 type-title-md [&_svg]:size-7',
      xl: 'size-[72px] type-display-md [&_svg]:size-9',
    },
    ring: { true: 'ring-2 ring-surface' },
  },
  defaultVariants: { size: 'md' },
});

const dotSize = { xs: 'size-2', sm: 'size-2.5', md: 'size-3', lg: 'size-3.5', xl: 'size-4' };

export interface AvatarProps extends VariantProps<typeof avatar> {
  /** Hide from assistive tech when the parent already names the person. */
  'aria-hidden'?: boolean;
  name?: string;
  src?: string;
  icon?: ReactNode;
  presence?: 'online' | 'idle' | 'offline';
  className?: string;
}

/** First letter of the first two words (works for Arabic names). */
export const initials = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join(' ');

/** Image, initials or icon avatar with optional presence dot. Figma: `Avatar` (Size × Type, Presence). */
export function Avatar({ name, src, icon, presence, size = 'md', ring, className, 'aria-hidden': hidden }: AvatarProps) {
  return (
    <span role={hidden ? undefined : 'img'} aria-hidden={hidden || undefined} aria-label={hidden ? undefined : name ?? 'avatar'} className={avatar({ size, ring, className })}>
      {src ? <img src={src} alt="" className="size-full rounded-full object-cover" /> : name ? <span aria-hidden>{initials(name)}</span> : icon ?? <User aria-hidden />}
      {presence && (
        <span
          role="img"
          aria-label={presence}
          className={cn('absolute bottom-0 end-0 rounded-full ring-2 ring-surface', dotSize[size ?? 'md'], {
            online: 'bg-presence-online', idle: 'bg-presence-idle', offline: 'bg-presence-offline',
          }[presence])}
        />
      )}
    </span>
  );
}

export interface AvatarGroupProps {
  people: { name: string; src?: string }[];
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

/** Overlapping avatars with "+N". Figma: `Avatar Group`. */
export function AvatarGroup({ people, max = 4, size = 'md', className }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className={cn('flex items-center', size === 'md' ? '-space-x-3 rtl:space-x-reverse' : '-space-x-2 rtl:space-x-reverse', className)}>
      {shown.map((p) => <Avatar key={p.name} name={p.name} src={p.src} size={size} ring />)}
      {rest > 0 && (
        <span dir="ltr" className={cn('aq-num relative inline-grid place-items-center rounded-full bg-muted font-bold text-fg-secondary ring-2 ring-surface', size === 'md' ? 'size-10 type-body-sm' : 'size-8 type-caption-md')}>+{rest}</span>
      )}
    </div>
  );
}
