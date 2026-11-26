import { cn } from '../../lib/cn';

const shimmer = 'bg-[linear-gradient(90deg,var(--aq-bg-skeleton)_25%,var(--aq-bg-skeleton-highlight)_50%,var(--aq-bg-skeleton)_75%)] bg-[length:200%_100%] animate-[aq-shimmer_1.4s_ease-in-out_infinite]';

export function SkeletonBlock({ className }: { className?: string }) {
  return <div aria-hidden className={cn('rounded-md', shimmer, className)} />;
}

export interface SkeletonProps {
  type?: 'text' | 'list-row' | 'card' | 'avatar' | 'map';
  lines?: number;
  className?: string;
}

/** Loading placeholder; used instead of spinners for content. Figma: `Skeleton` (Text / List Row / Card / Avatar / Map). */
export function Skeleton({ type = 'text', lines = 3, className }: SkeletonProps) {
  const content = {
    text: (
      <div className="flex flex-col gap-2">
        {Array.from({ length: lines }).map((_, i) => <SkeletonBlock key={i} className={cn('h-3.5', i === lines - 1 ? 'w-2/3' : 'w-full')} />)}
      </div>
    ),
    avatar: <SkeletonBlock className="size-12 rounded-full" />,
    'list-row': (
      <div className="flex items-center gap-3 py-2">
        <SkeletonBlock className="size-10 shrink-0 rounded-full" />
        <div className="flex flex-1 flex-col gap-2"><SkeletonBlock className="h-3.5 w-1/2" /><SkeletonBlock className="h-3 w-1/3" /></div>
        <SkeletonBlock className="h-6 w-14 rounded-full" />
      </div>
    ),
    card: (
      <div className="flex flex-col gap-4 rounded-xl bg-surface p-6">
        <SkeletonBlock className="h-4 w-1/3" />
        <SkeletonBlock className="h-12 w-1/2" />
        <SkeletonBlock className="h-2.5 w-full rounded-full" />
      </div>
    ),
    map: <SkeletonBlock className="h-64 w-full rounded-xl" />,
  }[type];
  return <div role="status" aria-busy="true" aria-label="Loading" className={className}>{content}</div>;
}
