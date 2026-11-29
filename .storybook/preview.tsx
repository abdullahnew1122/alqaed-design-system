import type { Preview, Decorator } from '@storybook/react-vite';
import { useEffect } from 'react';
import { AlQaedProvider, type Brand, type ColorMode } from '../src/provider/AlQaedProvider';
import type { Locale } from '../src/i18n';
import { setSampleLocale, sx } from '../src/i18n/sample';
import { alqaedTheme } from './theme';
import '../src/styles/global.css';

const withAlQaed: Decorator = (Story, ctx) => {
  const brand = (ctx.globals.brand ?? 'loyalty') as Brand;
  const theme = (ctx.globals.theme ?? 'light') as ColorMode;
  const locale = (ctx.globals.locale ?? 'en') as Locale;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  // Sample copy in story args is authored in Arabic; show it in the active language.
  setSampleLocale(locale);
  const args = Object.fromEntries(Object.entries(ctx.args).map(([k, v]) => [k, typeof v === 'string' ? sx(v) : v]));
  // Mirror on <html> so portalled overlays (popovers, modals, toasts) pick up the same tokens.
  useEffect(() => {
    const el = document.documentElement;
    el.setAttribute('data-brand', brand);
    el.setAttribute('data-theme', theme);
    el.setAttribute('lang', locale);
    el.setAttribute('dir', dir);
  }, [brand, theme, locale, dir]);
  const isDocs = ctx.viewMode === 'docs';
  const fullscreen = ctx.parameters.layout === 'fullscreen';
  return (
    <AlQaedProvider brand={brand} theme={theme} locale={locale} className={fullscreen ? 'min-h-screen bg-canvas' : isDocs ? 'rounded-xl bg-canvas p-6' : 'min-h-screen bg-canvas p-6'}>
      {Story({ args })}
    </AlQaedProvider>
  );
};

const phone = (name: string, width: number, height: number) => ({ name, styles: { width: `${width}px`, height: `${height}px` }, type: 'mobile' as const });

const preview: Preview = {
  decorators: [withAlQaed],
  globalTypes: {
    brand: {
      description: 'Brand mode (Figma: Brand collection)',
      toolbar: {
        title: 'Brand', icon: 'paintbrush', dynamicTitle: true,
        items: [
          { value: 'loyalty', title: 'Loyalty · ذهبي', right: '🟡' },
          { value: 'marketing', title: 'Marketing · ذهبي/أسود', right: '⚫' },
          { value: 'sales', title: 'Sales · أخضر', right: '🟢' },
        ],
      },
    },
    theme: {
      description: 'Color mode (Figma: Color collection)',
      toolbar: { title: 'Theme', icon: 'mirror', dynamicTitle: true, items: [{ value: 'light', title: 'Light', icon: 'sun' }, { value: 'dark', title: 'Dark', icon: 'moon' }] },
    },
    locale: {
      description: 'Language + direction (Figma: Language collection)',
      toolbar: { title: 'Language', icon: 'globe', dynamicTitle: true, items: [{ value: 'ar', title: 'العربية · RTL' }, { value: 'en', title: 'English · LTR' }] },
    },
  },
  initialGlobals: { brand: 'loyalty', theme: 'light', locale: 'en' },
  parameters: {
    layout: 'padded',
    controls: { expanded: true, sort: 'requiredFirst', matchers: { color: /(background|color)$/i, date: /Date$/i } },
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: ['Introduction', 'Getting Started', 'Foundations', ['Colors', 'Typography', 'Spacing & Radius', 'Elevation', 'Motion', 'Iconography', 'Tokens'], 'Components', ['Actions', 'Forms', 'Selection', 'Data Display', 'Feedback', 'Navigation', 'Overlays'], 'Al-Qaed', ['App Patterns', 'Loyalty', 'Field Ops', 'Map & Tracking', 'Dashboards'], 'Templates', ['Loyalty App', 'Marketing App', 'Sales App']],
      },
    },
    docs: { theme: alqaedTheme, codePanel: true, source: { type: 'dynamic', excludeDecorators: true } },
    a11y: {
      // Structural/ARIA rules fail the test run. Contrast + catalog-only rules
      // (many app bars / headings on one page) are kept as "needs review" in the
      // Accessibility panel instead of hard failures — see README › Accessibility.
      test: 'error',
      config: {
        rules: ['color-contrast', 'landmark-unique', 'landmark-no-duplicate-banner', 'heading-order'].map((id) => ({ id, reviewOnFail: true })),
      },
    },
    viewport: {
      options: {
        androidSmall: phone('Android small · 360', 360, 740),
        iphone13: phone('iPhone 13/14 · 390', 390, 844),
        iphoneProMax: phone('iPhone Pro Max · 430', 430, 932),
        tablet: { name: 'Tablet · 768', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
        desktop: { name: 'Desktop · 1280', styles: { width: '1280px', height: '800px' }, type: 'desktop' },
      },
    },
  },
  tags: ['autodocs'],
};

export default preview;
