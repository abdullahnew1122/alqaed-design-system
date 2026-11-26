import { type ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { cn } from '../../lib/cn';

export type StepState = 'done' | 'current' | 'upcoming' | 'error';

/** Single step bubble + label. Figma: `Step Item` (Done / Current / Upcoming / Error). */
export function StepItem({ index, label, state, connector }: { index: number; label: ReactNode; state: StepState; /** Line to the next step (used by Stepper). */ connector?: 'done' | 'todo' }) {
  return (
    <li aria-current={state === 'current' ? 'step' : undefined} className={cn('flex items-start', connector ? 'flex-1' : 'flex-none')}>
     <div className="flex flex-col items-center gap-1.5">
      <span className={cn('aq-num grid size-8 place-items-center rounded-full border-2 type-number-sm font-bold transition-colors [&_svg]:size-4', {
        done: 'border-accent bg-accent text-fg-on-accent',
        current: 'border-accent bg-surface text-fg-link shadow-focus',
        upcoming: 'border-line-default bg-surface text-fg-muted',
        error: 'border-status-negative-solid bg-status-negative-soft text-fg-negative',
      }[state])}>
        {state === 'done' ? <Check strokeWidth={3} /> : state === 'error' ? <X strokeWidth={3} /> : index}
      </span>
      <span className={cn('type-caption-md', state === 'upcoming' ? 'text-fg-muted' : 'font-bold text-fg-primary')}>{label}</span>
     </div>
      {connector && <span aria-hidden className={cn('mx-1 mt-4 h-0.5 flex-1 rounded-full', connector === 'done' ? 'bg-accent' : 'bg-line-default')} />}
    </li>
  );
}

export interface StepperProps { steps: ReactNode[]; current: number; errorAt?: number; className?: string }

/** Multi-step form progress (Merchant → Location → Photos → Review). Flows with reading direction. Figma: `Stepper`. */
export function Stepper({ steps, current, errorAt, className }: StepperProps) {
  return (
    <ol className={cn('flex w-full items-start', className)}>
      {steps.map((s, i) => {
        const state: StepState = errorAt === i ? 'error' : i < current ? 'done' : i === current ? 'current' : 'upcoming';
        return (
          <StepItem key={i} index={i + 1} label={s} state={state} connector={i < steps.length - 1 ? (i < current ? 'done' : 'todo') : undefined} />
        );
      })}
    </ol>
  );
}
