import {
  Calendar as AriaCalendar, CalendarGrid, CalendarCell, CalendarGridHeader, CalendarHeaderCell, CalendarGridBody,
  Heading, Button, type CalendarProps as AriaCalendarProps, type DateValue,
} from 'react-aria-components';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface CalendarProps<T extends DateValue> extends Omit<AriaCalendarProps<T>, 'className'> {
  className?: string;
}

const navBtn = 'grid size-10 cursor-pointer place-items-center rounded-full text-icon-primary outline-none data-hovered:bg-hover data-pressed:bg-pressed data-focus-visible:focus-ring data-disabled:text-icon-disabled';

/**
 * Month calendar. Week starts Saturday, Arabic month names, Western digits in Outfit.
 * Arrow keys follow the reading direction. Figma: `Calendar`.
 */
export function Calendar<T extends DateValue>({ className, ...props }: CalendarProps<T>) {
  return (
    <AriaCalendar firstDayOfWeek="sat" {...props} className={cn('w-[328px] max-w-full rounded-xl bg-surface p-4 text-fg-primary', className)}>
      <header className="mb-3 flex items-center gap-1">
        <Button slot="previous" className={navBtn}><ChevronLeft className="size-5 rtl-mirror" /></Button>
        <Heading className="flex-1 text-center type-title-md" />
        <Button slot="next" className={navBtn}><ChevronRight className="size-5 rtl-mirror" /></Button>
      </header>
      <CalendarGrid className="w-full border-separate border-spacing-y-1">
        <CalendarGridHeader>
          {(day) => <CalendarHeaderCell className="pb-1 type-caption-md font-bold text-fg-muted">{day}</CalendarHeaderCell>}
        </CalendarGridHeader>
        <CalendarGridBody>
          {(date) => (
            <CalendarCell
              date={date}
              className={[
                'aq-num mx-auto grid size-10 cursor-pointer place-items-center rounded-full type-body-sm outline-none',
                'data-hovered:bg-hover data-pressed:bg-pressed data-focus-visible:focus-ring',
                'data-outside-month:invisible data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-unavailable:text-fg-disabled data-unavailable:line-through',
                'data-selected:bg-accent data-selected:font-bold data-selected:text-fg-on-accent',
                '[&[data-today]:not([data-selected])]:border [&[data-today]:not([data-selected])]:border-accent-border [&[data-today]:not([data-selected])]:text-fg-link',
              ].join(' ')}
            />
          )}
        </CalendarGridBody>
      </CalendarGrid>
    </AriaCalendar>
  );
}
