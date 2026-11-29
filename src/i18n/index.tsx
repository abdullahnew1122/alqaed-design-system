import { createContext, useContext, type ReactNode } from 'react';
import { strings, type StringKey } from './strings.generated';
import { setSampleLocale } from './sample';
export { sx } from './sample';

export type Locale = 'ar' | 'en';
export { strings, type StringKey };

const LocaleContext = createContext<Locale>('ar');

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  setSampleLocale(locale);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, dir: locale === 'ar' ? ('rtl' as const) : ('ltr' as const), isRTL: locale === 'ar' };
}

/** Translate a Figma `content/*` key. Falls back to the key itself. */
export function useT() {
  const locale = useContext(LocaleContext);
  return (key: StringKey) => (strings[locale] as Record<string, string>)[key] ?? key;
}

/** Western digits everywhere (design rule), locale-aware grouping. */
export function formatNumber(n: number, locale: Locale = 'ar', opts?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', opts).format(n);
}
