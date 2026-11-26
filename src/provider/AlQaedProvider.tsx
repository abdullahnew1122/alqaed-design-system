import { type ReactNode, type HTMLAttributes } from 'react';
import { I18nProvider } from 'react-aria-components';
import { LocaleProvider, type Locale } from '../i18n';
import { cn } from '../lib/cn';

export type Brand = 'loyalty' | 'marketing' | 'sales';
export type ColorMode = 'light' | 'dark';

export interface AlQaedProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Brand mode from the Figma `Brand` collection. Loyalty & Marketing are gold, Sales is green. */
  brand?: Brand;
  /** Color mode from the Figma `Color` collection. */
  theme?: ColorMode;
  /** Language mode from the Figma `Language` collection. Sets `lang` + `dir` (ar = RTL). */
  locale?: Locale;
  children: ReactNode;
}

/**
 * Root provider. Puts brand, color mode, language and direction on one element so every
 * token (CSS variable) re-resolves underneath it. Can be nested to scope a section.
 */
export function AlQaedProvider({ brand = 'loyalty', theme = 'light', locale = 'ar', className, children, ...rest }: AlQaedProviderProps) {
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <div data-brand={brand} data-theme={theme} lang={locale} dir={dir} className={cn('aq-root', className)} {...rest}>
      <I18nProvider locale={locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US'}>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </I18nProvider>
    </div>
  );
}
