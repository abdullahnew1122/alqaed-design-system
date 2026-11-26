import { SearchField as AriaSearchField, Input, Button, type SearchFieldProps as AriaSearchFieldProps } from 'react-aria-components';
import { Search, X } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { Spinner } from '../actions/Spinner';
import { fieldBox, fieldRoot, inputReset, FieldLabel, type BaseFieldProps } from './field';

export interface SearchFieldProps extends Omit<AriaSearchFieldProps, 'className' | 'children'>, Omit<BaseFieldProps, 'errorMessage' | 'description'> {
  placeholder?: string;
  isLoading?: boolean;
}

/** Pill search with clear button. Esc clears, Enter submits. Figma: `Search Field`. */
export function SearchField({ label, size, placeholder, isLoading, className, ...props }: SearchFieldProps) {
  const t = useT();
  return (
    <AriaSearchField aria-label={label ? undefined : t('action/search')} {...props} className={cn(fieldRoot, className)}>
      <FieldLabel>{label}</FieldLabel>
      <div className={fieldBox({ size, className: 'rounded-full' })}>
        {isLoading ? <Spinner size="sm" tone="neutral" /> : <Search aria-hidden />}
        <Input placeholder={placeholder ?? t('field/search-merchant')} className={cn(inputReset, '[&::-webkit-search-cancel-button]:hidden')} />
        <Button aria-label="Clear" className="grid size-8 cursor-pointer place-items-center rounded-full outline-none group-data-empty:hidden data-focus-visible:focus-ring data-hovered:bg-hover">
          <X />
        </Button>
      </div>
    </AriaSearchField>
  );
}
