import { type ReactNode, type HTMLAttributes } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';
import { cn } from '../../lib/cn';
import { sx } from '../../i18n';

export const card = tv({
  base: 'flex flex-col gap-4 rounded-xl p-6 text-fg-primary',
  variants: {
    variant: {
      flat: 'bg-surface',
      outline: 'border border-line-default bg-surface',
      elevated: 'bg-surface-raised shadow-raised',
      accent: 'bg-accent-pale',
      hero: 'bg-hero-bg text-hero-fg',
      brand: 'bg-gradient-brand',
    },
    padding: { none: 'p-0', sm: 'p-4', md: 'p-6' },
    pressable: { true: 'cursor-pointer outline-none transition duration-150 hover:shadow-raised active:scale-[0.99] focus-visible:focus-ring' },
  },
  defaultVariants: { variant: 'flat', padding: 'md' },
});

export interface CardProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof card> {}

/** Surface for grouped content. 24px radius, 24px padding. Figma: `Card` (Flat / Outline / Elevated / Accent / Hero / Brand). */
export function Card({ variant, padding, pressable, className, ...props }: CardProps) {
  return <div role={pressable ? 'button' : undefined} tabIndex={pressable ? 0 : undefined} {...props} className={card({ variant, padding, pressable, className })} />;
}

export function CardHeader({ title, subtitle, action, className }: { title: ReactNode; subtitle?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-start gap-3', className)}>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="type-title-md">{title}</h3>
        {subtitle && <p className="type-body-sm opacity-75">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export interface SectionHeaderProps { title: ReactNode; action?: ReactNode; className?: string }

/** Section title with an optional 'عرض الكل' link. Figma: `Section Header`. */
export function SectionHeader({ title, action, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex min-h-10 items-center justify-between gap-3', className)}>
      <h2 className="type-title-lg text-fg-primary">{title}</h2>
      {action}
    </div>
  );
}

export interface KeyValueRowProps { label: ReactNode; value: ReactNode; numeric?: boolean; className?: string }

/** Label on the start side, value on the end side. Figma: `Key-Value Row`. */
export function KeyValueRow({ label, value, numeric, className }: KeyValueRowProps) {
  return (
    <div className={cn('flex min-h-11 items-center justify-between gap-4 border-b border-line-subtle py-2 last:border-b-0', className)}>
      <span className="type-body-sm text-fg-secondary">{label}</span>
      <span className={cn('type-body-md font-bold text-fg-primary', numeric && 'aq-num')}>{value}</span>
    </div>
  );
}
