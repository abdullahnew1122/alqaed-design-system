import { ToggleButtonGroup, ToggleButton, type Key, type ToggleButtonGroupProps } from 'react-aria-components';
import { type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface SegmentedItem { id: Key; label: ReactNode; icon?: ReactNode }

export interface SegmentedControlProps extends Omit<ToggleButtonGroupProps, 'className' | 'children' | 'selectionMode'> {
  items: SegmentedItem[];
  className?: string;
  'aria-label': string;
}

/** 2–4 mutually exclusive options (Today / Week / Month). Figma: `Segmented Control`. */
export function SegmentedControl({ items, className, defaultSelectedKeys, ...props }: SegmentedControlProps) {
  return (
    <ToggleButtonGroup
      {...props}
      selectionMode="single"
      disallowEmptySelection
      defaultSelectedKeys={defaultSelectedKeys ?? [items[0]?.id]}
      className={cn('flex w-full gap-1 rounded-full bg-muted p-1', className)}
    >
      {items.map((it) => (
        <ToggleButton
          key={it.id}
          id={it.id}
          className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full type-button-sm text-fg-secondary outline-none transition duration-150 data-hovered:text-fg-primary data-selected:bg-surface data-selected:text-fg-primary data-selected:shadow-card data-focus-visible:focus-ring [&_svg]:size-4"
        >
          {it.icon}
          {it.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
