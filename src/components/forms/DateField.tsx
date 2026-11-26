import { DatePicker, DateInput, DateSegment, Group, Button, Popover, Dialog, type DatePickerProps, type DateValue } from 'react-aria-components';
import { CalendarDays } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { Calendar } from '../overlays/Calendar';
import { fieldBox, fieldRoot, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

export interface DateFieldProps<T extends DateValue> extends Omit<DatePickerProps<T>, 'className' | 'children'>, BaseFieldProps {}

/** Segmented date input (DD / MM / YYYY) with a calendar popover. Dates in Outfit. Figma: `Date Field`. */
export function DateField<T extends DateValue>({ label, description, errorMessage, size, className, ...props }: DateFieldProps<T>) {
  const t = useT();
  return (
    <DatePicker {...props} className={cn(fieldRoot, className)}>
      <FieldLabel isRequired={props.isRequired}>{label ?? t('field/date')}</FieldLabel>
      <Group className={fieldBox({ size })}>
        <DateInput className="aq-num flex flex-1 gap-0.5">
          {(segment) => (
            <DateSegment
              segment={segment}
              className="rounded-sm px-0.5 tabular-nums outline-none data-placeholder:text-fg-muted data-focused:bg-accent-soft data-focused:text-fg-primary data-[type=literal]:px-0 data-[type=literal]:text-fg-muted"
            />
          )}
        </DateInput>
        <Button className="-me-2 grid size-9 cursor-pointer place-items-center rounded-full outline-none data-hovered:bg-hover data-focus-visible:focus-ring">
          <CalendarDays />
        </Button>
      </Group>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
      <Popover className="rounded-xl shadow-modal data-entering:animate-[aq-fade-up_150ms]">
        <Dialog className="outline-none">
          <Calendar />
        </Dialog>
      </Popover>
    </DatePicker>
  );
}
