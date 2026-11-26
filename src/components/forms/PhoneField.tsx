import { useState } from 'react';
import { TextField as AriaTextField, Input, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { fieldBox, fieldRoot, inputReset, FieldLabel, FieldDescription, FieldErrorMessage, type BaseFieldProps } from './field';

/** Converts Arabic-Indic / Persian digits to Western digits and strips everything else. */
export function normalizeDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, '')
    .replace(/^(00)?20(?=1)/, '')
    .replace(/^0(?=1)/, '');
}

/** Egyptian mobile: 10 digits after +20, starting with 10/11/12/15. */
export const isValidEgyptMobile = (digits: string) => /^1[0125]\d{8}$/.test(digits);

export interface PhoneFieldProps extends Omit<AriaTextFieldProps, 'className' | 'children'>, BaseFieldProps {
  placeholder?: string;
  /** Show the green check when the number is complete and valid. */
  showValidIcon?: boolean;
}

/**
 * Mobile number with a fixed +20 prefix. The number is always typed LTR inside RTL layouts,
 * pasted "+20…" is accepted and Arabic-Indic digits are converted. Figma: `Phone Field`.
 */
export function PhoneField({ label, description, errorMessage, size, placeholder = '10 0000 0000', showValidIcon = true, className, value, defaultValue, onChange, ...props }: PhoneFieldProps) {
  const t = useT();
  const [inner, setInner] = useState(normalizeDigits(String(defaultValue ?? '')));
  const current = value !== undefined ? normalizeDigits(String(value)) : inner;
  const valid = isValidEgyptMobile(current);
  return (
    <AriaTextField
      {...props}
      value={current}
      onChange={(v) => {
        const n = normalizeDigits(v).slice(0, 10);
        setInner(n);
        onChange?.(n);
      }}
      inputMode="tel"
      autoComplete="tel-national"
      className={cn(fieldRoot, className)}
    >
      <FieldLabel isRequired={props.isRequired}>{label ?? t('field/phone')}</FieldLabel>
      <div className={fieldBox({ size })} dir="ltr">
        <span className="aq-num border-e border-line-default pe-3 font-bold text-fg-primary">+20</span>
        <Input placeholder={placeholder} className={cn(inputReset, 'aq-num tracking-wide')} />
        {showValidIcon && valid && <CheckCircle2 aria-label="valid" className="!text-status-positive-solid" />}
      </div>
      <FieldDescription>{description}</FieldDescription>
      <FieldErrorMessage>{errorMessage}</FieldErrorMessage>
    </AriaTextField>
  );
}
