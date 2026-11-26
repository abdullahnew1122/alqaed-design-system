import { type ReactNode } from 'react';
import { TagGroup, TagList, Tag, Label, Button, type TagGroupProps, type Key } from 'react-aria-components';
import { X } from 'lucide-react';
import { cn } from '../../lib/cn';

export interface ChipItem { id: Key; label: ReactNode; icon?: ReactNode }

export interface ChipGroupProps extends Omit<TagGroupProps, 'className' | 'children'> {
  items: ChipItem[];
  label?: string;
  /** Show the × on each chip and call `onRemove`. */
  isClosable?: boolean;
  className?: string;
}

const chipClass = [
  'flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line-default bg-surface px-3.5 type-button-sm text-fg-primary outline-none transition duration-150',
  'data-hovered:bg-hover data-selected:border-accent-border data-selected:bg-accent-pale data-selected:text-fg-link',
  'data-focus-visible:focus-ring data-disabled:cursor-not-allowed data-disabled:opacity-40 [&_svg]:size-4',
].join(' ');

/** Filter / choice chips with optional removal. Figma: `Chip` (Selected × Closable × Direction). */
export function ChipGroup({ items, label, isClosable, className, selectionMode = 'multiple', ...props }: ChipGroupProps) {
  return (
    <TagGroup {...props} selectionMode={selectionMode} aria-label={label ?? props['aria-label']} className={cn('flex flex-col gap-2', className)}>
      {label && <Label className="type-body-sm font-bold text-fg-primary">{label}</Label>}
      <TagList items={items} className="flex flex-wrap gap-2">
        {(item) => (
          <Tag id={item.id} textValue={String(item.label)} className={chipClass}>
            {item.icon}
            {item.label}
            {isClosable && (
              <Button slot="remove" className="-me-1.5 grid size-6 cursor-pointer place-items-center rounded-full outline-none data-hovered:bg-pressed">
                <X className="size-3.5" />
              </Button>
            )}
          </Tag>
        )}
      </TagList>
    </TagGroup>
  );
}
