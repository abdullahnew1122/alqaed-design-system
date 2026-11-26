import { type ReactNode } from 'react';
import { Label as AriaLabel, Text, FieldError } from 'react-aria-components';
import { AlertCircle } from 'lucide-react';
import { tv } from 'tailwind-variants';
import { cn } from '../../lib/cn';

/** Shared look of every input box (Text, Phone, Password, Search, Select, Date…). */
export const fieldBox = tv({
  base: [
    'flex w-full items-center gap-2 rounded-md border border-line-default bg-surface px-4 text-fg-primary transition-[border-color,box-shadow] duration-150 ease-standard',
    'focus-within:border-line-focus focus-within:shadow-focus',
    'group-data-invalid:border-status-negative-solid group-data-invalid:focus-within:shadow-focus-negative',
    'group-data-disabled:border-line-disabled group-data-disabled:bg-disabled group-data-disabled:text-fg-disabled',
    '[&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-icon-secondary',
  ],
  variants: { size: { sm: 'h-10 type-body-sm', md: 'h-12 type-body-md', lg: 'h-14 type-body-lg' } },
  defaultVariants: { size: 'md' },
});

export const inputReset = 'min-w-0 flex-1 bg-transparent outline-none placeholder:text-fg-muted disabled:cursor-not-allowed';

export function FieldLabel({ children, isRequired, className }: { children?: ReactNode; isRequired?: boolean; className?: string }) {
  if (!children) return null;
  return (
    <AriaLabel className={cn('type-body-sm font-bold text-fg-primary', className)}>
      {children}
      {isRequired && <span aria-hidden className="ms-0.5 text-fg-negative">*</span>}
    </AriaLabel>
  );
}

export function FieldDescription({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return <Text slot="description" className="type-caption-md text-fg-secondary">{children}</Text>;
}

export function FieldErrorMessage({ children }: { children?: ReactNode }) {
  return (
    <FieldError className="flex items-center gap-1 type-caption-md font-bold text-fg-negative">
      <AlertCircle aria-hidden className="size-3.5" />
      {children}
    </FieldError>
  );
}

export interface BaseFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const fieldRoot = 'group flex w-full flex-col gap-1.5';
