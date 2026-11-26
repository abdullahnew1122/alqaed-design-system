// Builds CSS custom properties + Tailwind v4 theme from the Figma variable export.
// Source of truth: tokens/figma-variables.json (exported from Figma file g8YWL2owrkBFCxFNxszm7t).
// Output: src/styles/tokens.css (generated, do not edit by hand).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const src = JSON.parse(fs.readFileSync(path.join(root, 'tokens/figma-variables.json'), 'utf8'));
const C = src.collections;
const slug = (n) => n.replace(/[\/\s]+/g, '-').toLowerCase();
const v = (n) => `var(--aq-${slug(n)})`;
const resolve = (val) => (typeof val === 'string' && val.startsWith('{') ? v(val.slice(1, -1)) : val);
const out = [];
const block = (sel, lines) => out.push(`${sel} {\n${lines.map((l) => '  ' + l).join('\n')}\n}\n`);

// 1. Primitives (one mode)
block(':root', Object.entries(C.Primitives.variables).map(([k, m]) => `--aq-${slug(k)}: ${m.Value};`));

// 2. Dimension (px unless unitless)
const unitless = (k) => k.startsWith('opacity') || k.startsWith('motion');
block(':root', Object.entries(C.Dimension.variables).map(([k, m]) => {
  let val = m.Value;
  if (k.startsWith('motion/duration')) val = `${Math.round(val * 1000)}ms`;
  else if (k.startsWith('opacity')) val = val / 100;
  else if (!unitless(k) && typeof val === 'number') val = `${val}px`;
  return `--aq-${slug(k)}: ${val};`;
}));

// 3. Brand modes -> [data-brand]
const brandModes = { Loyalty: 'loyalty', Marketing: 'marketing', Sales: 'sales' };
for (const [mode, attr] of Object.entries(brandModes)) {
  const sel = mode === 'Loyalty' ? `:root, [data-brand="${attr}"]` : `[data-brand="${attr}"]`;
  block(sel, Object.entries(C.Brand.variables).map(([k, m]) => `--aq-${slug(k)}: ${resolve(m[mode])};`));
}

// 4. Color modes -> light / dark. Re-declared on every themed element so that
//    nested [data-brand] wrappers re-resolve their brand aliases.
const colorLines = (mode) => Object.entries(C.Color.variables).map(([k, m]) => `--aq-${slug(k)}: ${resolve(m[mode])};`);
block(':root, [data-brand], [data-theme="light"], [data-theme="dark"] [data-theme="light"]', [...colorLines('Light'), 'color-scheme: light;']);
block('[data-theme="dark"], [data-theme="dark"] [data-brand]:not([data-theme="light"])', [...colorLines('Dark'), 'color-scheme: dark;']);

// 5. Language modes -> [lang]
const langLine = (mode) => Object.entries(C.Language.variables)
  .filter(([k]) => !k.startsWith('content/') && !k.startsWith('locale/'))
  .map(([k, m]) => {
    let val = m[mode];
    if (k.startsWith('font/family')) val = val === 'Shubbak' ? `'Shubbak', 'Outfit Variable', 'Outfit', system-ui, sans-serif` : `'Outfit Variable', 'Outfit', system-ui, sans-serif`;
    else if (k.startsWith('type/') && typeof val === 'number') val = `${val}px`;
    return `--aq-${slug(k)}: ${val};`;
  });
block(':root, [lang="ar"]', langLine('Arabic'));
block('[lang="en"]', langLine('English'));

// 6. Tailwind v4 theme mapping (semantic names)
const twName = (k) => {
  const [group, ...rest] = k.split('/');
  const r = rest.join('-');
  if (group === 'bg') return r;              // bg-canvas, bg-surface ...
  if (group === 'text') return `fg-${r}`;    // text-fg-primary
  if (group === 'icon') return `icon-${r}`;
  if (group === 'border') return `line-${r}`;
  if (group === 'accent') return r === 'solid' ? 'accent' : `accent-${r}`;
  return slug(k);
};
const theme = [];
for (const k of Object.keys(C.Color.variables)) theme.push(`--color-${twName(k)}: ${v(k)};`);
for (const k of Object.keys(C.Primitives.variables)) if (!k.startsWith('alpha')) theme.push(`--color-${slug(k)}: ${v(k)};`);
for (const k of Object.keys(C.Dimension.variables).filter((k) => k.startsWith('radius/'))) theme.push(`--radius-${k.split('/')[1]}: ${v(k)};`);
theme.push(
  `--font-sans: var(--aq-font-family-primary);`,
  `--font-num: var(--aq-font-family-numeric);`,
  `--shadow-card: 0 1px 2px var(--aq-shadow-soft), 0 2px 8px var(--aq-shadow-soft);`,
  `--shadow-raised: 0 4px 16px var(--aq-shadow-default);`,
  `--shadow-sheet: 0 -8px 24px var(--aq-shadow-default);`,
  `--shadow-modal: 0 16px 48px var(--aq-shadow-strong);`,
  `--shadow-fab: 0 6px 20px var(--aq-shadow-strong);`,
  `--shadow-focus: 0 0 0 4px var(--aq-shadow-focus);`,
  `--shadow-focus-negative: 0 0 0 4px var(--aq-status-negative-soft);`,
  `--ease-standard: var(--aq-motion-easing-standard);`,
  `--breakpoint-xs: 360px;`,
);
out.push(`@theme inline {\n${theme.map((l) => '  ' + l).join('\n')}\n}\n`);

// 7. Typography utilities from the Language type scale: type-display-number, type-body-md ...
const typeKeys = [...new Set(Object.keys(C.Language.variables).filter((k) => k.startsWith('type/')).map((k) => k.split('/').slice(1, -1).join('/')))];
const weights = { 'display/number': 800, 'display/lg': 700, 'display/md': 700, 'title/lg': 700, 'title/md': 700, 'body/lg': 400, 'body/md': 400, 'body/sm': 400, 'caption/md': 400, 'caption/sm': 500, 'button/lg': 700, 'button/md': 700, 'button/sm': 700, 'number/xl': 800, 'number/lg': 700, 'number/md': 700, 'number/sm': 500, 'number/xs': 500 };
for (const t of typeKeys) {
  const numeric = t.startsWith('number') || t === 'display/number';
  out.push(`@utility type-${slug(t)} {\n  font-family: ${numeric ? 'var(--aq-font-family-numeric)' : 'var(--aq-font-family-primary)'};\n  font-size: ${v(`type/${t}/size`)};\n  line-height: ${v(`type/${t}/line-height`)};\n  letter-spacing: ${v(`type/${t}/tracking`)};\n  font-weight: ${weights[t] ?? 400};${numeric ? '\n  font-variant-numeric: tabular-nums;' : ''}\n}\n`);
}

const header = `/* GENERATED by scripts/build-tokens.mjs from tokens/figma-variables.json. Do not edit. */\n`;
fs.writeFileSync(path.join(root, 'src/styles/tokens.css'), header + out.join('\n'));

// 8. UI copy (content/*) -> typed dictionary for <I18nProvider>
const strings = { ar: {}, en: {} };
for (const [k, m] of Object.entries(C.Language.variables)) if (k.startsWith('content/')) { const key = k.slice(8); strings.ar[key] = m.Arabic; strings.en[key] = String(m.English); }
fs.writeFileSync(path.join(root, 'src/i18n/strings.generated.ts'), `/* GENERATED from Figma Language variables (content/*). Do not edit. */\nexport const strings = ${JSON.stringify(strings, null, 2)} as const;\nexport type StringKey = keyof typeof strings.ar;\n`);

// 9. Flat JSON for docs pages
fs.writeFileSync(path.join(root, 'src/tokens/tokens.generated.json'), JSON.stringify(src.collections));
console.log('tokens: wrote src/styles/tokens.css, src/i18n/strings.generated.ts, src/tokens/tokens.generated.json');
