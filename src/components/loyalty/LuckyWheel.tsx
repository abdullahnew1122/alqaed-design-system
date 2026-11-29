import { useState } from 'react';
import { cn } from '../../lib/cn';
import { useT, sx } from '../../i18n';
import { Button } from '../actions/Button';

export interface WheelSegment { id: string; label: string }

export interface LuckyWheelProps {
  segments?: WheelSegment[];
  /** Winning segment id comes from the server, never from the animation. */
  onSpin?: () => Promise<string> | string;
  onSpinEnd?: (segment: WheelSegment) => void;
  isDisabled?: boolean;
  size?: number;
  className?: string;
}

const defaults = (): WheelSegment[] => [sx('شنطة بادي'), sx('20 نقطة'), sx('تيشيرت'), sx('50 نقطة'), sx('كاب'), sx('10 نقاط'), sx('شنطة بادي'), sx('حظ أوفر')].map((l, i) => ({ id: String(i), label: l }));
const fills = ['var(--aq-gold-400)', 'var(--aq-gold-100)', 'var(--aq-gold-500)', 'var(--aq-neutral-0)'];

/**
 * Prize wheel. Result is requested from the server first, then animated to that segment.
 * Reduced motion: shows the result directly. Figma: `Lucky Wheel` (Idle / Spinning / Result).
 */
export function LuckyWheel({ segments: segs, onSpin, onSpinEnd, isDisabled, size = 300, className }: LuckyWheelProps) {
  const t = useT();
  const [rotation, setRotation] = useState(0);
  const [state, setState] = useState<'idle' | 'spinning' | 'result'>('idle');
  const [result, setResult] = useState<WheelSegment | null>(null);
  const segments = segs ?? defaults();
  const n = segments.length;
  const seg = 360 / n;
  const r = size / 2;

  const spin = async () => {
    setState('spinning');
    const id = onSpin ? await onSpin() : segments[Math.floor(Math.random() * n)].id;
    const idx = Math.max(0, segments.findIndex((s) => s.id === id));
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const target = 360 * (reduce ? 0 : 6) + (360 - (idx * seg + seg / 2));
    setRotation((prev) => prev - (prev % 360) + target);
    setTimeout(() => { setState('result'); setResult(segments[idx]); onSpinEnd?.(segments[idx]); }, reduce ? 50 : 4200);
  };

  const path = (i: number) => {
    const a0 = ((i * seg - 90) * Math.PI) / 180;
    const a1 = (((i + 1) * seg - 90) * Math.PI) / 180;
    return `M${r},${r} L${r + r * Math.cos(a0)},${r + r * Math.sin(a0)} A${r},${r} 0 0 1 ${r + r * Math.cos(a1)},${r + r * Math.sin(a1)} Z`;
  };

  return (
    <div className={cn('flex flex-col items-center gap-6', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg aria-hidden width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn('drop-shadow-xl', isDisabled && 'grayscale opacity-60')} style={{ transform: `rotate(${rotation}deg)`, transition: state === 'spinning' ? 'transform 4.2s cubic-bezier(0.15, 0, 0, 1)' : undefined }}>
          {segments.map((s, i) => {
            const mid = ((i + 0.5) * seg - 90) * (Math.PI / 180);
            const tx = r + r * 0.62 * Math.cos(mid);
            const ty = r + r * 0.62 * Math.sin(mid);
            return (
              <g key={i}>
                <path d={path(i)} fill={fills[i % fills.length]} stroke="var(--aq-neutral-900)" strokeWidth={2} />
                <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${(i + 0.5) * seg} ${tx} ${ty})`} fontSize={size / 24} fontWeight={700} fill="var(--aq-neutral-900)" style={{ fontFamily: 'var(--aq-font-family-primary)' }}>
                  {s.label}
                </text>
              </g>
            );
          })}
          <circle cx={r} cy={r} r={r - 3} fill="none" stroke="var(--aq-neutral-900)" strokeWidth={6} />
          <circle cx={r} cy={r} r={r * 0.14} fill="var(--aq-neutral-900)" />
        </svg>
        <span aria-hidden className="absolute start-1/2 -top-2 -translate-x-1/2 rtl:translate-x-1/2 border-x-[12px] border-t-[22px] border-x-transparent border-t-status-negative-solid drop-shadow" />
      </div>
      <div aria-live="assertive" className="min-h-8 type-title-lg text-fg-primary">
        {state === 'result' && result && <span className="animate-[aq-pop_300ms]">{t('loyalty/congrats')} {result.label}</span>}
      </div>
      <Button size="lg" onPress={spin} isDisabled={isDisabled || state === 'spinning'} isLoading={state === 'spinning'} className="min-w-48">
        {t('action/spin')}
      </Button>
    </div>
  );
}
