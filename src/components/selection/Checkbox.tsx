import { type ReactNode } from 'react';
import {
  Checkbox as AriaCheckbox, CheckboxGroup as AriaCheckboxGroup, Label, Text, FieldError,
  type CheckboxProps as AriaCheckboxProps, type CheckboxGroupProps as AriaCheckboxGroupProps, composeRenderProps,
} from 'react-aria-components';
import { Check, Minus } from 'lucide-react';
import { tv } from 'tailwind-variants';
import { cn } from '../../lib/cn';

const box = tv({
  base: [
    'grid shrink-0 place-items-center rounded-sm border-[1.5px] border-line-strong bg-surface text-transparent transition duration-150 ease-standard',
    'group-data-selected:border-accent group-data-selected:bg-accent group-data-selected:text-icon-on-accent',
    'group-data-indeterminate:border-accent group-data-indeterminate:bg-accent group-data-indeterminate:text-icon-on-accent',
    'group-data-focus-visible:focus-ring group-data-pressed:scale-90',
    'group-data-invalid:border-status-negative-solid',
    'group-data-disabled:border-line-disabled group-data-disabled:bg-disabled group-data-disabled:text-icon-disabled',
  ],
  variants: { size: { sm: 'size-5 [&_svg]:size-3.5', md: 'size-6 [&_svg]:size-4' } },
  defaultVariants: { size: 'md' },
});

export interface CheckboxProps extends Omit<AriaCheckboxProps, 'className'> {
  size?: 'sm' | 'md';
  description?: ReactNode;
  className?: string;
}

/** Figma: `Checkbox` (Off / On / Indeterminate × Default / Disabled × RTL/LTR). Space toggles. */
export function Checkbox({ size = 'md', description, className, children, ...props }: CheckboxProps) {
  return (
    <AriaCheckbox {...props} className={cn('group flex min-h-12 cursor-pointer items-center gap-3 text-fg-primary outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled', className)}>
      {composeRenderProps(children, (c, { isSelected, isIndeterminate }) => (
        <>
          <span className={box({ size })}>{isIndeterminate ? <Minus strokeWidth={3} /> : isSelected ? <Check strokeWidth={3} /> : null}</span>
          {(c || description) && (
            <span className="flex flex-col">
              <span className={size === 'sm' ? 'type-body-sm' : 'type-body-md'}>{c}</span>
              {description && <span className="type-caption-md text-fg-secondary">{description}</span>}
            </span>
          )}
        </>
      ))}
    </AriaCheckbox>
  );
}

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, 'className' | 'children'> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
  className?: string;
}

/** A labelled list of checkboxes (e.g. product types). */
export function CheckboxGroup({ label, description, errorMessage, orientation = 'vertical', children, className, ...props }: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup {...props} className={cn('group flex flex-col gap-2', className)}>
      {label && <Label className="type-body-sm font-bold text-fg-primary">{label}</Label>}
      <div className={cn('flex', orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap gap-x-6')}>{children}</div>
      {description && <Text slot="description" className="type-caption-md text-fg-secondary">{description}</Text>}
      <FieldError className="type-caption-md font-bold text-fg-negative">{errorMessage}</FieldError>
    </AriaCheckboxGroup>
  );
}
