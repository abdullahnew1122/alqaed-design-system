import { useState } from 'react';
import { TextField as AriaTextField, TextArea as AriaTextArea, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { fieldBox, fieldRoot, inputReset, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

export interface TextAreaProps extends Omit<AriaTextFieldProps, 'className' | 'children'>, Omit<BaseFieldProps, 'size'> {
  placeholder?: string;
  rows?: number;
  /** Show a live character counter (requires `maxLength`). */
  showCounter?: boolean;
}

/** Multi-line notes with optional counter. Figma: `Text Area`. */
export function TextArea({ label, description, errorMessage, placeholder, rows = 4, showCounter = true, className, ...props }: TextAreaProps) {
  const [count, setCount] = useState(String(props.defaultValue ?? props.value ?? '').length);
  return (
    <AriaTextField
      {...props}
      onChange={(v) => {
        setCount(v.length);
        props.onChange?.(v);
      }}
      className={cn(fieldRoot, className)}
    >
      <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>
      <div className={fieldBox({ className: 'h-auto items-start py-3' })}>
        <AriaTextArea rows={rows} placeholder={placeholder} className={cn(inputReset, 'resize-none type-body-md')} />
      </div>
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <FieldDescription>{description}</FieldDescription>
          <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
        </div>
        {showCounter && props.maxLength && (
          <span className="aq-num type-caption-md text-fg-muted" aria-live="polite">
            {count}/{props.maxLength}
          </span>
        )}
      </div>
    </AriaTextField>
  );
}
