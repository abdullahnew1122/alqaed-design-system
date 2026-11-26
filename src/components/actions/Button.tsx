import { type ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps, composeRenderProps } from 'react-aria-components';
import { tv, type VariantProps } from 'tailwind-variants';
import { Spinner } from './Spinner';

export const button = tv({
  base: [
    'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-sans font-bold',
    'cursor-pointer outline-none transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-standard',
    'data-focus-visible:focus-ring data-pressed:scale-[0.98]',
    'data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:text-fg-disabled data-disabled:border-transparent data-disabled:shadow-none',
  ],
  variants: {
    variant: {
      primary: 'bg-accent text-fg-on-accent data-hovered:bg-accent-hover data-pressed:bg-accent-pressed',
      secondary: 'bg-control-secondary-bg text-fg-primary data-hovered:bg-control-secondary-bg-pressed data-pressed:bg-control-secondary-bg-pressed',
      outline: 'border border-line-inverse bg-surface text-fg-primary data-hovered:bg-control-outline-pressed data-pressed:bg-control-outline-pressed',
      ghost: 'bg-transparent text-fg-link data-hovered:bg-hover data-pressed:bg-pressed',
      destructive: 'border border-status-negative-solid bg-surface text-fg-negative data-hovered:bg-status-negative-soft data-pressed:bg-status-negative-soft',
    },
    size: {
      sm: 'h-9 min-w-9 px-4 type-button-sm',
      md: 'h-12 min-w-12 px-6 type-button-md',
      lg: 'h-14 min-w-14 px-8 type-button-lg',
    },
    radius: { none: 'rounded-none', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg', xl: 'rounded-xl', full: 'rounded-full' },
    fullWidth: { true: 'w-full' },
    isLoading: { true: 'cursor-wait' },
  },
  defaultVariants: { variant: 'primary', size: 'md', radius: 'xl' },
});

export interface ButtonProps extends Omit<AriaButtonProps, 'children' | 'className'>, VariantProps<typeof button> {
  children?: ReactNode;
  className?: string;
  /** Icon or element before the label (start side: right in RTL). */
  startContent?: ReactNode;
  /** Icon or element after the label (end side: left in RTL). */
  endContent?: ReactNode;
  /** Shows a spinner in place of the start icon and blocks presses. */
  isLoading?: boolean;
}

/**
 * Primary action. Figma: `Button` (Variant × Size × State). Rule: text on gold is always ink,
 * one Primary per screen, 48px minimum touch height at `md`.
 */
export function Button({ variant, size, radius, fullWidth, isLoading, startContent, endContent, children, className, isDisabled, ...props }: ButtonProps) {
  return (
    <AriaButton
      {...props}
      isDisabled={isDisabled}
      isPending={isLoading}
      className={composeRenderProps(className, (cls) => button({ variant, size, radius, fullWidth, isLoading, className: cls }))}
    >
      {isLoading ? <Spinner size="sm" tone="current" /> : startContent}
      {children}
      {!isLoading && endContent}
    </AriaButton>
  );
}
