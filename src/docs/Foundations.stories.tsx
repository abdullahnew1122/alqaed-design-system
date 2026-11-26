import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';
import { type LucideIcon, Home, Gift, History, User, Map, MapPin, Store, Tractor, Warehouse, Users, FileCheck2, BarChart3, Bell, ScanLine, QrCode, Camera, Search, SlidersHorizontal, Plus, Minus, Check, X, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, Phone, Lock, Eye, EyeOff, CalendarDays, Clock3, Navigation, LocateFixed, Layers, Route, Star, Disc3, PartyPopper, Coins, TrendingUp, TrendingDown, CloudOff, Wifi, RefreshCw, AlertTriangle, Info, CheckCircle2, XCircle, Settings, LogOut, Globe, Moon, Sun, Pencil, Trash2, Share2, MoreVertical, ImagePlus, Play, Square, Crown } from 'lucide-react';
import tokens from '../tokens/tokens.generated.json';
import { useLocale } from '../i18n';
import { cn } from '../lib/cn';

type Coll = { modes: string[]; variables: Record<string, Record<string, string | number>> };
const C = tokens as unknown as Record<string, Coll>;
const slug = (n: string) => n.replace(/[\/\s]+/g, '-').toLowerCase();

const meta = { title: 'Foundations', tags: ['!autodocs'], parameters: { layout: 'padded' } } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function useComputed(varName: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState('');
  useEffect(() => {
    const read = () => { if (ref.current) setV(getComputedStyle(ref.current).getPropertyValue(varName).trim()); };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-theme', 'data-brand', 'lang'] });
    return () => mo.disconnect();
  }, [varName]);
  return [ref, v] as const;
}

function toRgb(c: string) {
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.fillStyle = c; const h = ctx.fillStyle as string;
  if (h.startsWith('#')) return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const m = h.match(/\d+(\.\d+)?/g); return m ? m.slice(0, 3).map(Number) : [0, 0, 0];
}
const lum = (rgb: number[]) => { const [r, g, b] = rgb.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a: string, b: string) => { const l1 = lum(toRgb(a)); const l2 = lum(toRgb(b)); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };

function Swatch({ name }: { name: string }) {
  const [ref, v] = useComputed(`--aq-${slug(name)}`);
  return (
    <div ref={ref} className="flex items-center gap-3 rounded-lg bg-surface p-2 pe-3 shadow-card">
      <span className="size-11 shrink-0 rounded-md border border-line-subtle" style={{ background: `var(--aq-${slug(name)})` }} />
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-num text-[13px] font-semibold text-fg-primary">{name}</span>
        <span className="font-num text-[11px] uppercase text-fg-secondary">{v}</span>
      </span>
    </div>
  );
}

const group = (prefix: string) => Object.keys(C.Color.variables).filter((k) => k.startsWith(prefix));

export const Colors: Story = {
  render: function R() {
    const groups: [string, string][] = [['Background', 'bg/'], ['Text', 'text/'], ['Icon', 'icon/'], ['Border', 'border/'], ['Accent (brand-driven)', 'accent/'], ['App bar & hero', 'app-bar/'], ['Hero', 'hero/'], ['Navigation', 'nav/'], ['Status', 'status/'], ['Merchant', 'merchant/'], ['Map', 'map/'], ['Presence', 'presence/'], ['Controls', 'control/']];
    const ramps = ['gold', 'glow', 'green', 'neutral', 'red', 'orange', 'success', 'blue'];
    return (
      <div className="flex max-w-[1200px] flex-col gap-10">
        <header className="flex flex-col gap-2">
          <h1 className="type-display-lg">Colors · الألوان</h1>
          <p className="max-w-2xl type-body-md text-fg-secondary">Semantic tokens from the Figma <b>Color</b> collection (Light / Dark) that alias the <b>Brand</b> collection (Loyalty / Marketing / Sales). Switch Brand and Theme in the toolbar — every swatch and its resolved value updates live.</p>
        </header>
        <ContrastTable />
        {groups.map(([title, p]) => (
          <section key={p} className="flex flex-col gap-3">
            <h2 className="type-title-lg">{title}</h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">{group(p).map((n) => <Swatch key={n} name={n} />)}</div>
          </section>
        ))}
        <section className="flex flex-col gap-3">
          <h2 className="type-title-lg">Gradients</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex h-28 items-end rounded-xl bg-gradient-brand p-4 type-body-md font-bold">gradient/brand · 135°</div>
            <div className="flex h-28 items-end rounded-xl bg-gradient-soft p-4 type-body-md font-bold">gradient/soft · 180°</div>
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="type-title-lg">Primitives</h2>
          {ramps.map((r) => {
            const keys = Object.keys(C.Primitives.variables).filter((k) => k.startsWith(r + '/'));
            return (
              <div key={r} className="flex flex-col gap-1.5">
                <span className="font-num text-xs font-semibold uppercase tracking-wider text-fg-muted">{r}</span>
                <div className="flex overflow-hidden rounded-lg">
                  {keys.map((k) => {
                    const hex = String(C.Primitives.variables[k].Value);
                    return (
                      <div key={k} className="flex h-16 flex-1 flex-col justify-end p-1.5 font-num text-[10px]" style={{ background: hex, color: contrast(hex, '#141210') > 4.5 ? '#141210' : '#fff' }}>
                        <span className="font-semibold">{k.split('/')[1]}</span><span className="opacity-75">{hex}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    );
  },
};

function ContrastRow({ fg, bg, label }: { fg: string; bg: string; label: string }) {
  const [ref, f] = useComputed(`--aq-${slug(fg)}`);
  const [ref2, b] = useComputed(`--aq-${slug(bg)}`);
  const ratio = f && b ? contrast(f, b) : 0;
  const pass = ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail';
  return (
    <tr ref={ref as never} className="border-b border-line-subtle last:border-0">
      <td className="py-2 pe-4"><span ref={ref2} className="inline-flex h-9 items-center rounded-md px-3 type-body-sm font-bold" style={{ background: `var(--aq-${slug(bg)})`, color: `var(--aq-${slug(fg)})` }}>{label}</span></td>
      <td className="py-2 pe-4 font-num text-xs text-fg-secondary">{fg} on {bg}</td>
      <td className="py-2 pe-4 font-num text-sm font-semibold">{ratio ? ratio.toFixed(2) : '…'}:1</td>
      <td className="py-2"><span className={cn('rounded-full px-2 py-0.5 font-num text-xs font-semibold', pass === 'Fail' ? 'bg-status-negative-soft text-fg-negative' : 'bg-status-positive-soft text-fg-positive')}>{pass}</span></td>
    </tr>
  );
}

function ContrastTable() {
  return (
    <section className="flex flex-col gap-3 rounded-xl bg-surface p-5">
      <h2 className="type-title-lg">Live contrast (WCAG)</h2>
      <table className="w-full text-start">
        <tbody>
          <ContrastRow fg="accent/on-solid" bg="accent/solid" label="تأكيد" />
          <ContrastRow fg="text/primary" bg="bg/surface" label="نص أساسي" />
          <ContrastRow fg="text/secondary" bg="bg/surface" label="نص ثانوي" />
          <ContrastRow fg="text/link" bg="bg/surface" label="عرض الكل" />
          <ContrastRow fg="app-bar/fg" bg="app-bar/bg" label="شريط التطبيق" />
          <ContrastRow fg="text/negative" bg="status/negative/soft" label="مرفوض" />
          <ContrastRow fg="text/warning" bg="status/warning/soft" label="قيد المراجعة" />
          <ContrastRow fg="text/positive" bg="status/positive/soft" label="تم الاعتماد" />
        </tbody>
      </table>
    </section>
  );
}

const typeStyles = ['display/number', 'display/lg', 'display/md', 'title/lg', 'title/md', 'body/lg', 'body/md', 'body/sm', 'caption/md', 'caption/sm', 'button/lg', 'button/md', 'button/sm', 'number/xl', 'number/lg', 'number/md', 'number/sm', 'number/xs'];

export const Typography: Story = {
  render: function R() {
    const { locale } = useLocale();
    const L = C.Language.variables;
    const mode = locale === 'ar' ? 'Arabic' : 'English';
    return (
      <div className="flex max-w-[1100px] flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="type-display-lg">Typography · الخطوط</h1>
          <p className="max-w-2xl type-body-md text-fg-secondary"><b>Shubbak (شباك)</b> for every Arabic string, <b>Outfit</b> for Latin and <b>every digit</b> (tabular). Sizes and line-heights come from the Figma <b>Language</b> collection, so Arabic gets taller lines than English. Toggle Language in the toolbar.</p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-xl bg-surface p-6"><span className="font-num text-xs text-fg-secondary">Shubbak · 200 → 900</span>{[200, 300, 400, 500, 600, 700, 800, 900].map((w) => <span key={w} style={{ fontFamily: 'Shubbak', fontWeight: w }} className="text-2xl">القائد للأعلاف <span className="font-num text-xs text-fg-secondary">{w}</span></span>)}</div>
          <div className="flex flex-col gap-2 rounded-xl bg-surface p-6"><span className="font-num text-xs text-fg-secondary">Outfit · 300 → 800</span>{[300, 400, 500, 600, 700, 800].map((w) => <span key={w} className="font-num text-2xl" style={{ fontWeight: w }}>Al-Qaed 1,370 +20 <span className="text-xs text-fg-muted">{w}</span></span>)}</div>
        </div>
        <div className="flex flex-col rounded-xl bg-surface">
          {typeStyles.map((s) => {
            const numeric = s.startsWith('number') || s === 'display/number';
            return (
              <div key={s} className="flex flex-col gap-2 border-b border-line-subtle p-5 last:border-0 md:flex-row md:items-center md:gap-6">
                <div className="flex w-48 shrink-0 flex-col font-num text-xs text-fg-secondary">
                  <span className="font-semibold text-fg-primary">type-{slug(s)}</span>
                  <span>{L[`type/${s}/size`][mode]} / {L[`type/${s}/line-height`][mode]} · tracking {L[`type/${s}/tracking`][mode]}</span>
                </div>
                <span className={`type-${slug(s)} min-w-0 truncate`}>{numeric ? '1,370 +4 00:45' : locale === 'ar' ? 'باقي 30 نقطة وتفتح العجلة' : '30 points to unlock the wheel'}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
};

export const SpacingAndRadius: Story = {
  name: 'Spacing & Radius',
  render: () => {
    const D = C.Dimension.variables;
    const space = Object.keys(D).filter((k) => k.startsWith('space/'));
    const radius = Object.keys(D).filter((k) => k.startsWith('radius/'));
    const sizes = Object.keys(D).filter((k) => k.startsWith('size/') || k.startsWith('layout/'));
    return (
      <div className="flex max-w-[1100px] flex-col gap-10">
        <h1 className="type-display-lg">Spacing, radius & sizes</h1>
        <section className="flex flex-col gap-2 rounded-xl bg-surface p-6">
          <h2 className="mb-2 type-title-lg">Spacing · 4px base</h2>
          {space.map((k) => (
            <div key={k} className="flex items-center gap-4"><span className="w-24 font-num text-xs text-fg-secondary">{k}</span><span className="h-4 rounded-sm bg-accent" style={{ width: Number(D[k].Value) * 4 }} /><span className="font-num text-xs">{D[k].Value}px</span></div>
          ))}
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="type-title-lg">Radius</h2>
          <div className="flex flex-wrap gap-4">
            {radius.map((k) => <div key={k} className="flex flex-col items-center gap-2"><span className="size-20 border-2 border-accent bg-accent-pale" style={{ borderRadius: Math.min(Number(D[k].Value), 40) }} /><span className="font-num text-xs text-fg-secondary">{k.split('/')[1]} · {D[k].Value}</span></div>)}
          </div>
        </section>
        <section className="grid grid-cols-2 gap-2 rounded-xl bg-surface p-6 md:grid-cols-4">
          <h2 className="col-span-full mb-2 type-title-lg">Sizes & layout</h2>
          {sizes.map((k) => <div key={k} className="flex justify-between gap-2 border-b border-line-subtle py-1.5 font-num text-xs"><span className="text-fg-secondary">{k}</span><span className="font-semibold">{D[k].Value}</span></div>)}
        </section>
      </div>
    );
  },
};

export const Elevation: Story = {
  render: () => (
    <div className="flex max-w-[1100px] flex-col gap-8">
      <h1 className="type-display-lg">Elevation & focus</h1>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {[['shadow-card', 'Elevation/1 Card'], ['shadow-raised', 'Elevation/2 Raised'], ['shadow-sheet', 'Elevation/3 Sheet'], ['shadow-modal', 'Elevation/4 Modal'], ['shadow-fab', 'Elevation/FAB'], ['shadow-focus', 'Focus/Ring'], ['shadow-focus-negative', 'Focus/Ring Negative']].map(([c, n]) => (
          <div key={c} className={`flex h-28 flex-col justify-end rounded-xl bg-surface p-4 ${c}`}><span className="font-num text-xs font-semibold">{n}</span><span className="font-num text-[11px] text-fg-secondary">{c}</span></div>
        ))}
      </div>
    </div>
  ),
};

export const Motion: Story = {
  render: function R() {
    const [on, setOn] = useState(false);
    const D = C.Dimension.variables;
    return (
      <div className="flex max-w-[900px] flex-col gap-6">
        <h1 className="type-display-lg">Motion</h1>
        <p className="type-body-md text-fg-secondary">Easing <code className="font-num">cubic-bezier(0.2, 0, 0, 1)</code>. Reduced-motion users get instant transitions (global rule in <code>global.css</code>).</p>
        <button type="button" onClick={() => setOn((v) => !v)} className="w-fit cursor-pointer rounded-xl bg-accent px-5 py-3 type-button-md text-fg-on-accent">Play</button>
        {['fast', 'base', 'slow', 'celebrate'].map((k) => (
          <div key={k} className="flex items-center gap-4 rounded-xl bg-surface p-4">
            <span className="w-40 font-num text-xs">motion/duration/{k} · {Math.round(Number(D[`motion/duration/${k}`].Value) * 1000)}ms</span>
            <div className="relative h-8 flex-1"><span className="absolute top-0 size-8 rounded-full bg-accent" style={{ insetInlineStart: on ? 'calc(100% - 2rem)' : 0, transition: `inset-inline-start var(--aq-motion-duration-${k}) var(--aq-motion-easing-standard)` }} /></div>
          </div>
        ))}
      </div>
    );
  },
};

const iconSet: [string, LucideIcon][] = Object.entries({ Home, Gift, History, User, Map, MapPin, Store, Tractor, Warehouse, Users, FileCheck2, BarChart3, Bell, ScanLine, QrCode, Camera, Search, SlidersHorizontal, Plus, Minus, Check, X, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, Phone, Lock, Eye, EyeOff, CalendarDays, Clock3, Navigation, LocateFixed, Layers, Route, Star, Disc3, PartyPopper, Coins, TrendingUp, TrendingDown, CloudOff, Wifi, RefreshCw, AlertTriangle, Info, CheckCircle2, XCircle, Settings, LogOut, Globe, Moon, Sun, Pencil, Trash2, Share2, MoreVertical, ImagePlus, Play, Square, Crown });
const directional = new Set(['ChevronRight', 'ChevronLeft', 'ArrowRight', 'ArrowLeft', 'Navigation', 'LogOut']);

export const Iconography: Story = {
  render: () => (
    <div className="flex max-w-[1100px] flex-col gap-6">
      <h1 className="type-display-lg">Iconography</h1>
      <p className="max-w-2xl type-body-md text-fg-secondary">Lucide icons, 24px, stroke 2 (matches the 62 icons on the Figma <b>Icons</b> page). Directional icons (marked ↔) mirror in RTL with the <code>rtl-mirror</code> utility.</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
        {iconSet.map(([n, I]) => {
          return (
            <div key={n} className="flex flex-col items-center gap-2 rounded-lg bg-surface p-4 text-icon-primary">
              <I className={cn('size-6', directional.has(n) && 'rtl-mirror')} />
              <span className="font-num text-[10px] text-fg-muted">{n}{directional.has(n) && ' ↔'}</span>
            </div>
          );
        })}
      </div>
    </div>
  ),
};

export const Tokens: Story = {
  name: 'Tokens (raw export)',
  render: () => (
    <div className="flex max-w-[1100px] flex-col gap-6">
      <h1 className="type-display-lg">Tokens</h1>
      <p className="type-body-md text-fg-secondary">All {Object.values(C).reduce((a, c) => a + Object.keys(c.variables).length, 0)} variables exported from Figma (<code>tokens/figma-variables.json</code>) and compiled by <code>npm run tokens</code> to CSS variables (<code>--aq-*</code>) and a Tailwind v4 theme.</p>
      {Object.entries(C).map(([name, coll]) => (
        <details key={name} className="rounded-xl bg-surface p-4" open={name === 'Brand'}>
          <summary className="cursor-pointer type-title-md">{name} <span className="font-num text-xs text-fg-secondary">· {Object.keys(coll.variables).length} vars · modes: {coll.modes.join(' / ')}</span></summary>
          <div tabIndex={0} role="region" aria-label="tokens" className="mt-3 max-h-[480px] overflow-auto focus-visible:focus-ring">
            <table className="w-full font-num text-xs">
              <thead className="sticky top-0 bg-surface"><tr><th className="p-1.5 text-start">Figma name</th><th className="p-1.5 text-start">CSS variable</th>{coll.modes.map((m) => <th key={m} className="p-1.5 text-start">{m}</th>)}</tr></thead>
              <tbody>
                {Object.entries(coll.variables).map(([k, vals]) => (
                  <tr key={k} className="border-t border-line-subtle"><td className="p-1.5">{k}</td><td className="p-1.5 text-fg-link">--aq-{slug(k)}</td>{coll.modes.map((m) => <td key={m} className="max-w-60 truncate p-1.5" dir="auto">{String(vals[m])}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </div>
  ),
};
