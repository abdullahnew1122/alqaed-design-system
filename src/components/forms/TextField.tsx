import { type ReactNode } from 'react';
import { TextField as AriaTextField, Input, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { fieldBox, fieldRoot, inputReset, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

export interface TextFieldProps extends Omit<AriaTextFieldProps, 'className' | 'children'>, BaseFieldProps {
  placeholder?: string;
  /** Icon at the start side (right in RTL). */
  startContent?: ReactNode;
  /** Icon or addon at the end side. */
  endContent?: ReactNode;
  inputClassName?: string;
}

/**
 * Single-line text input. Label sits above the field, never placeholder-only.
 * Figma: `Text Field` (Default / Focused / Filled / Error / Disabled × RTL/LTR).
 */
export function TextField({ label, description, errorMessage, size, placeholder, startContent, endContent, className, inputClassName, ...props }: TextFieldProps) {
  return (
    <AriaTextField {...props} className={cn(fieldRoot, className)}>
      <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>
      <div className={fieldBox({ size })}>
        {startContent}
        <Input placeholder={placeholder} className={cn(inputReset, inputClassName)} />
        {endContent}
      </div>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaTextField>
  );
}
