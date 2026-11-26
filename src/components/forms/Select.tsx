import { type ReactNode } from 'react';
import {
  Select as AriaSelect, SelectValue, Button, Popover, ListBox, ListBoxItem,
  type SelectProps as AriaSelectProps, type ListBoxItemProps, type Key,
} from 'react-aria-components';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { fieldBox, fieldRoot, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

export interface SelectOption { id: Key; label: string; description?: string; icon?: ReactNode; isDisabled?: boolean }

export interface SelectProps extends Omit<AriaSelectProps<SelectOption>, 'className' | 'children' | 'items'>, BaseFieldProps {
  options: SelectOption[];
  placeholder?: string;
}

export const listBoxItemClass = [
  'flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 py-2 type-body-md text-fg-primary outline-none',
  'data-focused:bg-hover data-pressed:bg-pressed data-selected:font-bold data-selected:text-fg-link',
  'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
].join(' ');

export function SelectItem({ children, ...props }: ListBoxItemProps & { children: ReactNode }) {
  return (
    <ListBoxItem {...props} className={listBoxItemClass}>
      {({ isSelected }) => (
        <>
          <span className="flex-1">{children}</span>
          {isSelected && <Check aria-hidden className="size-5 text-icon-accent" />}
        </>
      )}
    </ListBoxItem>
  );
}

/** Opens a listbox popover (bottom sheet on mobile apps). Figma: `Select` (Default / Open / Filled / Error / Disabled). */
export function Select({ label, description, errorMessage, size, options, placeholder, className, ...props }: SelectProps) {
  const t = useT();
  return (
    <AriaSelect {...props} placeholder={placeholder ?? t('field/select-placeholder')} className={cn(fieldRoot, className)}>
      <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>
      <Button className={fieldBox({ size, className: 'cursor-pointer text-start outline-none data-focus-visible:border-line-focus data-focus-visible:shadow-focus data-pressed:border-line-focus group-data-open:border-line-focus group-data-open:shadow-focus' })}>
        <SelectValue className="flex-1 truncate data-placeholder:text-fg-muted" />
        <ChevronDown aria-hidden className="transition-transform duration-200 group-data-open:rotate-180" />
      </Button>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
      <Popover className="w-(--trigger-width) overflow-auto rounded-lg border border-line-subtle bg-surface-raised p-1.5 shadow-raised data-entering:animate-[aq-fade-up_150ms]">
        <ListBox items={options} className="outline-none">
          {(item) => (
            <SelectItem id={item.id} textValue={item.label} isDisabled={item.isDisabled}>
              <span className="flex items-center gap-2">{item.icon}{item.label}</span>
            </SelectItem>
          )}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
