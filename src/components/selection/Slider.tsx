import { Slider as AriaSlider, SliderTrack, SliderThumb, SliderOutput, Label, type SliderProps as AriaSliderProps } from 'react-aria-components';
import { cn } from '../../lib/cn';
import { sx } from '../../i18n';

export interface SliderProps extends Omit<AriaSliderProps<number>, 'className'> {
  label?: string;
  /** Unit appended to the value, e.g. 'كم'. */
  unit?: string;
  className?: string;
}

/** Range filter (e.g. distance up to 20 km). Fills from the start side; arrow keys follow direction. Figma: `Slider`. */
export function Slider({ label, unit, className, ...props }: SliderProps) {
  return (
    <AriaSlider {...props} className={cn('flex w-full flex-col gap-3', className)}>
      <div className="flex items-center justify-between">
        {label && <Label className="type-body-sm font-bold text-fg-primary">{label}</Label>}
        <SliderOutput className="aq-num type-number-sm font-bold text-fg-link">
          {({ state }) => `${state.getThumbValueLabel(0)}${unit ? ` ${unit}` : ''}`}
        </SliderOutput>
      </div>
      <SliderTrack className="relative h-8 w-full">
        {({ state, isDisabled }) => (
          <>
            <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-control-track" />
            <div className={cn('absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full start-0', isDisabled ? 'bg-icon-disabled' : 'bg-accent')} style={{ width: `${state.getThumbPercent(0) * 100}%` }} />
            <SliderThumb className="top-1/2 size-7 cursor-grab rounded-full border-[3px] border-accent bg-control-thumb shadow-raised outline-none transition-[width,height] data-dragging:size-8 data-dragging:cursor-grabbing data-focus-visible:focus-ring data-disabled:border-icon-disabled" />
          </>
        )}
      </SliderTrack>
    </AriaSlider>
  );
}
