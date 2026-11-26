import { type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface ListItemProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Icon, Avatar or any node at the start side. */
  leading?: ReactNode;
  /** `chevron` | a node (Switch, value text…) | none. */
  trailing?: 'chevron' | ReactNode;
  onPress?: () => void;
  isDisabled?: boolean;
  className?: string;
}

/** Row in a settings list or menu. Figma: `List Item` (Leading × Trailing × Direction, Show subtitle). */
export function ListItem({ title, subtitle, leading, trailing, onPress, isDisabled, className }: ListItemProps) {
  const Comp = onPress ? 'button' : 'div';
  return (
    <Comp
      type={onPress ? 'button' : undefined}
      onClick={onPress}
      disabled={onPress ? isDisabled : undefined}
      className={cn(
        'flex min-h-14 w-full items-center gap-3 px-4 py-3 text-start text-fg-primary',
        onPress && 'cursor-pointer outline-none hover:bg-hover active:bg-pressed focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
    >
      {leading && <span className="grid shrink-0 place-items-center text-icon-primary [&>svg]:size-6">{leading}</span>}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate type-body-md font-bold">{title}</span>
        {subtitle && <span className="truncate type-body-sm text-fg-secondary">{subtitle}</span>}
      </span>
      {trailing === 'chevron' ? <ChevronRight aria-hidden className="size-5 shrink-0 text-icon-muted rtl-mirror" /> : trailing}
    </Comp>
  );
}
