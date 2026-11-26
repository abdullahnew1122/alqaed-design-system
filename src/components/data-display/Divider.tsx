import { Separator } from 'react-aria-components';
import { cn } from '../../lib/cn';

export interface DividerProps {
  type?: 'full' | 'inset' | 'vertical';
  className?: string;
}

/** Figma: `Divider` (Full / Inset / Vertical). */
export function Divider({ type = 'full', className }: DividerProps) {
  return (
    <Separator
      orientation={type === 'vertical' ? 'vertical' : 'horizontal'}
      className={cn('shrink-0 border-none bg-line-default', type === 'vertical' ? 'mx-1 h-6 w-px self-center' : 'h-px w-full', type === 'inset' && 'ms-16 w-auto', className)}
    />
  );
}
