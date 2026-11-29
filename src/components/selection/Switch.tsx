import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps, composeRenderProps } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { sx } from '../../i18n';

export interface SwitchProps extends Omit<AriaSwitchProps, 'className'> {
  size?: 'sm' | 'md';
  className?: string;
}

/** On/off setting (e.g. 'متصل الآن', notifications). Thumb travels toward the end side. Figma: `Switch`. */
export function Switch({ size = 'md', className, children, ...props }: SwitchProps) {
  const track = size === 'md' ? 'h-7 w-12' : 'h-6 w-10';
  const thumb = size === 'md' ? 'size-6 group-data-selected:translate-x-5 rtl:group-data-selected:-translate-x-5' : 'size-5 group-data-selected:translate-x-4 rtl:group-data-selected:-translate-x-4';
  return (
    <AriaSwitch {...props} className={cn('group flex min-h-12 cursor-pointer items-center gap-3 text-fg-primary outline-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled', className)}>
      {composeRenderProps(children, (c) => (
        <>
          <span className={cn('flex shrink-0 items-center rounded-full bg-control-track p-0.5 transition-colors duration-200 group-data-selected:bg-accent group-data-focus-visible:focus-ring group-data-disabled:opacity-40', track)}>
            <span className={cn('rounded-full bg-control-thumb shadow-card transition-transform duration-200 ease-standard', thumb)} />
          </span>
          {c && <span className="type-body-md">{c}</span>}
        </>
      ))}
    </AriaSwitch>
  );
}
