import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Store, Tractor, Warehouse, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import { Checkbox, CheckboxGroup } from './Checkbox';
import { RadioGroup, Radio, RadioCard } from './Radio';
import { Switch } from './Switch';
import { Slider } from './Slider';
import { SegmentedControl } from './SegmentedControl';
import { ChipGroup } from './Chip';
import { Section, Stack, Row } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Selection/Checkbox',
  component: Checkbox,
  parameters: { docs: { description: { component: 'Checkbox, check list, radio, radio card, switch, slider, segmented control and chips (Figma `03 · Selection Controls`). Figma `Checkbox` (Off / On / Indeterminate × Default / Disabled × RTL/LTR). Space toggles; the whole row is the 48px touch target.' } } },
  args: { children: 'موافق على الشروط والأحكام' },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const cb = within(canvasElement).getByRole('checkbox');
    await userEvent.click(cb);
    await expect(cb).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(cb).not.toBeChecked();
  },
};

export const States: Story = {
  render: (args) => (
    <Stack className="gap-1">
      <Checkbox {...args}>Off</Checkbox>
      <Checkbox {...args} defaultSelected>On</Checkbox>
      <Checkbox {...args} isIndeterminate>Indeterminate</Checkbox>
      <Checkbox {...args} isInvalid>Invalid</Checkbox>
      <Checkbox {...args} isDisabled>Disabled</Checkbox>
      <Checkbox {...args} isDisabled defaultSelected>Disabled + on</Checkbox>
      <Checkbox {...args} description={sx('هتوصلك رسالة على الموبايل عند كل هدية')}>{sx('مع وصف')}</Checkbox>
      <Checkbox {...args} size="sm">Small</Checkbox>
    </Stack>
  ),
};

export const CheckList: Story = {
  name: 'Check list (group + select all)',
  render: function R() {
    const all = [sx('بادي 50 كيلو'), sx('بادي 100 كيلو'), sx('علف تسمين'), sx('علف بادي ناعم')];
    const [sel, setSel] = useState<string[]>([sx('بادي 50 كيلو')]);
    return (
      <div className="flex max-w-[358px] flex-col rounded-xl bg-surface p-4">
        <Checkbox isSelected={sel.length === all.length} isIndeterminate={sel.length > 0 && sel.length < all.length} onChange={(v) => setSel(v ? all : [])} className="border-b border-line-subtle font-bold">{sx('اختيار الكل')}</Checkbox>
        <CheckboxGroup aria-label={sx('المنتجات')} value={sel} onChange={setSel}>
          {all.map((p) => <Checkbox key={p} value={p}>{p}</Checkbox>)}
        </CheckboxGroup>
      </div>
    );
  },
};
