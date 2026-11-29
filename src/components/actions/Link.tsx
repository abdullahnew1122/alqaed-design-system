import { Link as AriaLink, type LinkProps as AriaLinkProps, composeRenderProps } from 'react-aria-components';
import { ChevronRight } from 'lucide-react';
import { tv, type VariantProps } from 'tailwind-variants';
import { sx } from '../../i18n';

const link = tv({
  base: [
    'inline-flex cursor-pointer items-center gap-1 rounded-sm font-bold text-fg-link outline-none underline-offset-4',
    'data-hovered:underline data-focus-visible:focus-ring data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-disabled:no-underline',
  ],
  variants: { size: { sm: 'type-button-sm [&_svg]:size-4', md: 'type-button-md [&_svg]:size-5' } },
  defaultVariants: { size: 'md' },
});

export interface LinkProps extends Omit<AriaLinkProps, 'className'>, VariantProps<typeof link> {
  className?: string;
  /** Show the trailing chevron. It flips automatically in RTL. */
  showChevron?: boolean;
}

/** Standalone or inline link in accent text color (e.g. 'عرض الكل'). Figma: `Link`. */
export function Link({ size, showChevron = true, className, children, ...props }: LinkProps) {
  return (
    <AriaLink {...props} className={composeRenderProps(className, (cls) => link({ size, className: cls }))}>
      {composeRenderProps(children, (c) => (
        <>
          {c}
          {showChevron && <ChevronRight aria-hidden className="rtl-mirror" />}
        </>
      ))}
    </AriaLink>
  );
}
