import { type ReactNode } from 'react';
import { ToggleButton as AriaToggleButton, type ToggleButtonProps as AriaToggleButtonProps, composeRenderProps } from 'react-aria-components';
import { tv, type VariantProps } from 'tailwind-variants';

const toggle = tv({
  base: [
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-line-default bg-surface font-bold text-fg-primary outline-none',
    'transition duration-150 ease-standard data-focus-visible:focus-ring data-pressed:scale-[0.98]',
    'data-selected:border-accent-border data-selected:bg-accent-pale data-selected:text-fg-link',
    'data-disabled:cursor-not-allowed data-disabled:opacity-40',
  ],
  variants: { size: { sm: 'h-9 px-4 type-button-sm [&_svg]:size-4', md: 'h-12 px-5 type-button-md [&_svg]:size-5' } },
  defaultVariants: { size: 'md' },
});

export interface ToggleButtonProps extends Omit<AriaToggleButtonProps, 'className' | 'children'>, VariantProps<typeof toggle> {
  icon?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** Binary toggle with `aria-pressed`. Figma: `Toggle Button` (Selected Off/On). */
export function ToggleButton({ size, icon, children, className, ...props }: ToggleButtonProps) {
  return (
    <AriaToggleButton {...props} className={composeRenderProps(className, (cls) => toggle({ size, className: cls }))}>
      {icon}
      {children}
    </AriaToggleButton>
  );
}
