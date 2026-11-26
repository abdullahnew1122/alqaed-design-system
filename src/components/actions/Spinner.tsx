import { tv, type VariantProps } from 'tailwind-variants';
import { useT } from '../../i18n';

const spinner = tv({
  base: 'inline-block shrink-0 animate-spin rounded-full border-solid border-current border-e-transparent',
  variants: {
    size: { sm: 'size-4 border-2', md: 'size-6 border-[2.5px]', lg: 'size-10 border-[3.5px]' },
    tone: { accent: 'text-accent', neutral: 'text-fg-secondary', inverse: 'text-fg-inverse', current: 'text-current' },
  },
  defaultVariants: { size: 'md', tone: 'accent' },
});

export interface SpinnerProps extends VariantProps<typeof spinner> {
  className?: string;
  /** Accessible label. Defaults to the Figma `content/state/loading` string. */
  label?: string;
}

/** Inline loading indicator. Prefer `Skeleton` for loading content. */
export function Spinner({ size, tone, className, label }: SpinnerProps) {
  const t = useT();
  return <span role="status" aria-label={label ?? t('state/loading')} className={spinner({ size, tone, className })} />;
}
