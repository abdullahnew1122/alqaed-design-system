import { type ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps, composeRenderProps } from 'react-aria-components';
import { tv, type VariantProps } from 'tailwind-variants';

const iconButton = tv({
  base: [
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full outline-none transition duration-150 ease-standard',
    'data-focus-visible:focus-ring data-pressed:scale-95',
    'data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:text-icon-disabled data-disabled:border-transparent',
  ],
  variants: {
    variant: {
      solid: 'bg-accent text-icon-on-accent data-hovered:bg-accent-hover data-pressed:bg-accent-pressed',
      soft: 'bg-accent-pale text-icon-accent data-hovered:bg-accent-soft data-pressed:bg-accent-soft',
      outline: 'border border-line-default bg-surface text-icon-primary data-pressed:bg-control-outline-pressed',
      ghost: 'bg-transparent text-icon-primary data-hovered:bg-hover data-pressed:bg-pressed',
    },
    size: { sm: 'size-9 [&_svg]:size-4', md: 'size-12 [&_svg]:size-5', lg: 'size-14 [&_svg]:size-6' },
  },
  defaultVariants: { variant: 'ghost', size: 'md' },
});

export interface IconButtonProps extends Omit<AriaButtonProps, 'children' | 'className'>, VariantProps<typeof iconButton> {
  /** Required: icon-only buttons need an accessible name. */
  'aria-label': string;
  children: ReactNode;
  className?: string;
}

/** Round touch target with an icon. Figma: `Icon Button`. Ghost in app bars, Soft for toolbars, Solid for emphasis. */
export function IconButton({ variant, size, className, children, ...props }: IconButtonProps) {
  return (
    <AriaButton {...props} className={composeRenderProps(className, (cls) => iconButton({ variant, size, className: cls }))}>
      {children}
    </AriaButton>
  );
}
