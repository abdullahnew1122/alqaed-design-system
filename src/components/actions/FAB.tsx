import { type ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps, composeRenderProps } from 'react-aria-components';
import { ScanLine } from 'lucide-react';
import { tv, type VariantProps } from 'tailwind-variants';
import { useT } from '../../i18n';

const fab = tv({
  base: [
    'inline-flex size-16 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-fab outline-none',
    'transition duration-150 ease-standard data-focus-visible:focus-ring data-pressed:scale-95 [&_svg]:size-7',
    'data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:bg-none data-disabled:text-icon-disabled data-disabled:shadow-none',
  ],
  variants: {
    styleVariant: {
      accent: 'bg-accent text-icon-on-accent data-pressed:bg-accent-pressed',
      gradient: 'bg-gradient-brand',
    },
  },
  defaultVariants: { styleVariant: 'accent' },
});

export interface FABProps extends Omit<AriaButtonProps, 'children' | 'className'>, VariantProps<typeof fab> {
  icon?: ReactNode;
  'aria-label'?: string;
  className?: string;
}

/** 64px floating action centred in the bottom nav: Scan (loyalty) / New visit (work apps). Figma: `FAB`. */
export function FAB({ icon = <ScanLine strokeWidth={2.25} />, styleVariant, className, ...props }: FABProps) {
  const t = useT();
  return (
    <AriaButton aria-label={props['aria-label'] ?? t('action/scan')} {...props} className={composeRenderProps(className, (cls) => fab({ styleVariant, className: cls }))}>
      {icon}
    </AriaButton>
  );
}
