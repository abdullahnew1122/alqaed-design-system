import { type ReactNode } from 'react';
import { cn } from '../lib/cn';

/** Titled block used inside showcase stories. */
export function Section({ title, children, className }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('flex flex-col gap-3', className)}>
      {title && <h4 className="font-num text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-secondary">{title}</h4>}
      {children}
    </section>
  );
}

export function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-wrap items-center gap-3', className)}>{children}</div>;
}

export function Stack({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col gap-8', className)}>{children}</div>;
}

/** Labelled cell in a variant × state matrix. */
export function Cell({ label, children, className }: { label: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-start gap-2', className)}>
      {children}
      <span className="font-num text-[11px] text-fg-secondary">{label}</span>
    </div>
  );
}

/** Phone-width column for mobile components. */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('w-full max-w-[390px]', className)}>{children}</div>;
}
