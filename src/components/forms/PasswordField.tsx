import { useState } from 'react';
import { TextField as AriaTextField, Input, Button, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { fieldBox, fieldRoot, inputReset, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

export interface PasswordFieldProps extends Omit<AriaTextFieldProps, 'className' | 'children' | 'type'>, BaseFieldProps {
  placeholder?: string;
  defaultVisible?: boolean;
}

/** Password with a reveal toggle that keeps the caret position. Figma: `Password Field` (Hidden/Shown). */
export function PasswordField({ label, description, errorMessage, size, placeholder = '••••••', defaultVisible = false, className, ...props }: PasswordFieldProps) {
  const t = useT();
  const [visible, setVisible] = useState(defaultVisible);
  return (
    <AriaTextField {...props} type={visible ? 'text' : 'password'} className={cn(fieldRoot, className)}>
      <FieldLabel isRequired={props.isRequired}>{label ?? t('field/password')}</FieldLabel>
      <div className={fieldBox({ size })}>
        <Lock aria-hidden />
        <Input placeholder={placeholder} className={cn(inputReset, 'aq-num')} dir="ltr" style={{ textAlign: 'start' }} />
        <Button
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onPress={() => setVisible((v) => !v)}
          excludeFromTabOrder={false}
          className="-me-2 grid size-9 cursor-pointer place-items-center rounded-full outline-none data-focus-visible:focus-ring data-hovered:bg-hover"
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </div>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaTextField>
  );
}
