import { type ReactNode } from 'react';
import {
  RadioGroup as AriaRadioGroup, Radio as AriaRadio, Label, Text, FieldError,
  type RadioGroupProps as AriaRadioGroupProps, type RadioProps as AriaRadioProps, composeRenderProps,
} from 'react-aria-components';
import { cn } from '../../lib/cn';

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'className' | 'children'> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Single choice. Arrow keys follow reading direction (reversed in RTL). Figma: `Radio`, `Radio Card`. */
export function RadioGroup({ label, description, errorMessage, children, className, orientation = 'vertical', ...props }: RadioGroupProps) {
  return (
    <AriaRadioGroup {...props} orientation={orientation} className={cn('group flex flex-col gap-2', className)}>
      {label && <Label className="type-body-sm font-bold text-fg-primary">{label}</Label>}
      <div className={cn('flex gap-2', orientation === 'vertical' ? 'flex-col gap-0' : 'flex-row flex-wrap')}>{children}</div>
      {description && <Text slot="description" className="type-caption-md text-fg-secondary">{description}</Text>}
      <FieldError className="type-caption-md font-bold text-fg-negative">{errorMessage}</FieldError>
    </AriaRadioGroup>
  );
}

export interface RadioProps extends Omit<AriaRadioProps, 'className'> {
  description?: ReactNode;
  className?: string;
}

export function Radio({ description, className, children, ...props }: RadioProps) {
  return (
    <AriaRadio {...props} className={cn('group flex min-h-12 cursor-pointer items-center gap-3 text-fg-primary outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled', className)}>
      {composeRenderProps(children, (c) => (
        <>
          <span className="grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] border-line-strong bg-surface transition duration-150 group-data-selected:border-accent group-data-focus-visible:focus-ring group-data-invalid:border-status-negative-solid group-data-disabled:border-line-disabled group-data-disabled:bg-disabled">
            <span className="size-3 scale-0 rounded-full bg-accent transition-transform duration-150 group-data-selected:scale-100 group-data-disabled:bg-icon-disabled" />
          </span>
          <span className="flex flex-col">
            <span className="type-body-md">{c}</span>
            {description && <span className="type-caption-md text-fg-secondary">{description}</span>}
          </span>
        </>
      ))}
    </AriaRadio>
  );
}

export interface RadioCardProps extends RadioProps {
  icon?: ReactNode;
}

/** Card-style radio for important picks (merchant type T2 / T3 / Farm). Figma: `Radio Card`. */
export function RadioCard({ icon, description, className, children, ...props }: RadioCardProps) {
  return (
    <AriaRadio
      {...props}
      className={cn(
        'group relative flex min-w-28 flex-1 cursor-pointer flex-col items-center gap-2 rounded-lg border-[1.5px] border-line-default bg-surface p-4 text-center text-fg-primary outline-none transition duration-150',
        'data-hovered:border-line-strong data-selected:border-accent data-selected:bg-accent-pale data-focus-visible:focus-ring data-pressed:scale-[0.98]',
        'data-disabled:cursor-not-allowed data-disabled:opacity-40',
        className,
      )}
    >
      {composeRenderProps(children, (c) => (
        <>
          <span className="absolute end-2.5 top-2.5 grid size-5 place-items-center rounded-full border-[1.5px] border-line-strong group-data-selected:border-accent">
            <span className="size-2.5 scale-0 rounded-full bg-accent transition-transform group-data-selected:scale-100" />
          </span>
          {icon && <span className="grid size-12 place-items-center rounded-full bg-muted text-icon-primary group-data-selected:bg-accent group-data-selected:text-icon-on-accent [&_svg]:size-6">{icon}</span>}
          <span className="type-body-md font-bold">{c}</span>
          {description && <span className="type-caption-md text-fg-secondary">{description}</span>}
        </>
      ))}
    </AriaRadio>
  );
}
