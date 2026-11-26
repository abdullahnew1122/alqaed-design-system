import { NumberField, Group, Input, Button, type NumberFieldProps } from 'react-aria-components';
import { Minus, Plus } from 'lucide-react';
import { tv } from 'tailwind-variants';
import { cn } from '../../lib/cn';
import { FieldLabel, FieldDescription, FieldErrorMessage, fieldRoot } from './field';

const stepBtn = tv({
  base: 'grid shrink-0 cursor-pointer place-items-center rounded-full bg-accent-pale text-icon-accent outline-none transition data-pressed:scale-95 data-pressed:bg-accent-soft data-focus-visible:focus-ring data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:text-icon-disabled',
  variants: { size: { md: 'size-10 [&_svg]:size-4', lg: 'size-12 [&_svg]:size-5' } },
});

export interface NumberStepperProps extends Omit<NumberFieldProps, 'className' | 'children'> {
  label?: string;
  description?: string;
  errorMessage?: string;
  size?: 'md' | 'lg';
  className?: string;
}

/** Quantity stepper (e.g. number of sacks). −/+ disable at min/max. Figma: `Number Stepper`. */
export function NumberStepper({ label, description, errorMessage, size = 'md', className, ...props }: NumberStepperProps) {
  return (
    <NumberField {...props} className={cn(fieldRoot, 'w-auto', className)}>
      <FieldLabel>{label}</FieldLabel>
      <Group className="flex w-fit items-center gap-3 rounded-full border border-line-default bg-surface p-1 group-data-disabled:bg-disabled">
        <Button slot="decrement" className={stepBtn({ size })}><Minus /></Button>
        <Input className={cn('aq-num w-12 bg-transparent text-center outline-none', size === 'lg' ? 'type-number-md' : 'type-number-sm font-bold')} />
        <Button slot="increment" className={stepBtn({ size })}><Plus /></Button>
      </Group>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </NumberField>
  );
}
