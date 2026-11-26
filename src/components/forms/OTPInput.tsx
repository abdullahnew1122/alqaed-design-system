import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { normalizeDigits } from './PhoneField';

export interface OTPInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  isInvalid?: boolean;
  errorMessage?: string;
  isDisabled?: boolean;
  label?: string;
  /** Seconds until "resend" is enabled. 0 hides the countdown. */
  resendIn?: number;
  onResend?: () => void;
  className?: string;
  autoFocus?: boolean;
}

/**
 * One-time code boxes. Always LTR (even inside RTL), accepts paste of the full code and SMS autofill
 * (`autocomplete="one-time-code"`). Figma: `OTP Input` (Empty / Focused / Filled / Error).
 */
export function OTPInput({ length = 6, value, defaultValue = '', onChange, onComplete, isInvalid, errorMessage, isDisabled, label, resendIn = 0, onResend, className, autoFocus }: OTPInputProps) {
  const t = useT();
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const code = (value ?? inner).slice(0, length);
  const [focused, setFocused] = useState<number | null>(null);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [left, setLeft] = useState(resendIn);
  useEffect(() => setLeft(resendIn), [resendIn]);
  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  const update = (next: string) => {
    const v = normalizeDigits(next).slice(0, length);
    setInner(v);
    onChange?.(v);
    if (v.length === length) onComplete?.(v);
    return v;
  };

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label id={`${id}-label`} className="type-body-sm font-bold text-fg-primary">{label ?? t('field/otp')}</label>
      <div role="group" aria-labelledby={`${id}-label`} dir="ltr" className="flex gap-2">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            aria-label={`${i + 1} / ${length}`}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            autoFocus={autoFocus && i === 0}
            disabled={isDisabled}
            aria-invalid={isInvalid || undefined}
            value={code[i] ?? ''}
            onFocus={(e) => { setFocused(i); e.currentTarget.select(); }}
            onBlur={() => setFocused(null)}
            onPaste={(e) => {
              e.preventDefault();
              const v = update(e.clipboardData.getData('text'));
              refs.current[Math.min(v.length, length - 1)]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !code[i] && i > 0) { refs.current[i - 1]?.focus(); update(code.slice(0, i - 1)); e.preventDefault(); }
              if (e.key === 'ArrowLeft') refs.current[i - 1]?.focus();
              if (e.key === 'ArrowRight') refs.current[i + 1]?.focus();
            }}
            onChange={(e) => {
              const digit = normalizeDigits(e.target.value).slice(-1);
              if (!digit) { update(code.slice(0, i) + code.slice(i + 1)); return; }
              const chars = code.padEnd(length, ' ').split('');
              chars[i] = digit;
              update(chars.join('').replace(/\s+$/, '').replace(/\s/g, ''));
              refs.current[i + 1]?.focus();
            }}
            className={cn(
              'aq-num size-12 rounded-md border bg-surface text-center type-number-md text-fg-primary outline-none transition-[border-color,box-shadow] duration-150',
              'border-line-default focus:border-line-focus focus:shadow-focus disabled:bg-disabled disabled:text-fg-disabled',
              code[i] && 'border-line-strong',
              isInvalid && 'border-status-negative-solid text-fg-negative focus:shadow-focus-negative',
              focused === i && 'border-line-focus',
            )}
          />
        ))}
      </div>
      {isInvalid && errorMessage && (
        <p role="alert" className="flex items-center gap-1 type-caption-md font-bold text-fg-negative"><AlertCircle className="size-3.5" />{errorMessage}</p>
      )}
      {onResend && (
        <button
          type="button"
          disabled={left > 0}
          onClick={() => { onResend(); setLeft(resendIn); }}
          className="w-fit cursor-pointer rounded-sm type-button-sm text-fg-link outline-none focus-visible:focus-ring disabled:cursor-default disabled:text-fg-muted"
        >
          {t('action/resend')}{left > 0 && <span className="aq-num ms-1">{`00:${String(left).padStart(2, '0')}`}</span>}
        </button>
      )}
    </div>
  );
}
