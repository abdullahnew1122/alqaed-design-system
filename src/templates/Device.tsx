import { type ReactNode } from 'react';

/** Phone frame used by the screen templates (radius 40 on desktop, full-bleed on mobile). */
export function Device({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-canvas shadow-modal sm:my-6 sm:min-h-[844px] sm:overflow-hidden sm:rounded-[40px] sm:border-8 sm:border-neutral-900">
      <div className="flex flex-1 flex-col">{children}</div>
      {nav && <div className="sticky bottom-0">{nav}</div>}
    </div>
  );
}
