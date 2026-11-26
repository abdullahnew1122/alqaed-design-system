import { type ReactNode } from 'react';
import { Tabs as AriaTabs, TabList, Tab, TabPanel, type TabsProps as AriaTabsProps, type Key } from 'react-aria-components';
import { cn } from '../../lib/cn';

export interface TabItem { id: Key; label: ReactNode; content?: ReactNode; badge?: number }

export interface TabsProps extends Omit<AriaTabsProps, 'className' | 'children'> {
  items: TabItem[];
  variant?: 'underline' | 'pill';
  'aria-label': string;
  className?: string;
}

/** Arrow keys follow reading direction. Figma: `Tabs` (Underline / Pill × Direction). */
export function Tabs({ items, variant = 'underline', className, ...props }: TabsProps) {
  return (
    <AriaTabs {...props} className={cn('flex w-full flex-col', className)}>
      <TabList aria-label={props['aria-label']} items={items} className={cn('flex', variant === 'underline' ? 'border-b border-line-default' : 'gap-2 overflow-x-auto')}>
        {(it) => (
          <Tab
            id={it.id}
            className={cn(
              'relative flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap outline-none transition-colors duration-150 data-focus-visible:focus-ring data-disabled:cursor-not-allowed data-disabled:opacity-40',
              variant === 'underline'
                ? 'h-12 flex-1 px-3 type-button-md text-fg-secondary data-hovered:text-fg-primary data-selected:text-fg-primary after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t-full after:bg-transparent data-selected:after:bg-accent'
                : 'h-10 rounded-full border border-line-default bg-surface px-4 type-button-sm text-fg-secondary data-selected:border-transparent data-selected:bg-inverse data-selected:text-fg-inverse',
            )}
          >
            {it.label}
            {it.badge !== undefined && <span className="aq-num grid h-5 min-w-5 place-items-center rounded-full bg-accent-pale px-1.5 text-[11px] text-fg-link">{it.badge}</span>}
          </Tab>
        )}
      </TabList>
      {items.map((it) => (
        <TabPanel key={it.id} id={it.id} className={cn('outline-none data-focus-visible:focus-ring', it.content !== undefined && 'pt-4')}>{it.content}</TabPanel>
      ))}
    </AriaTabs>
  );
}
