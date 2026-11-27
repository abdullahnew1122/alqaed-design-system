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
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Selection/Slider',
  component: Slider,
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SliderStory: StoryObj<typeof Slider> = {
  name: 'Slider',
  render: function R() {
    const t = useT();
    return (
      <Stack className="max-w-[358px] gap-8">
        <Slider label={t('kpi/distance')} unit={t('unit/km')} defaultValue={5} minValue={1} maxValue={20} />
        <Slider label="Disabled" defaultValue={12} maxValue={20} isDisabled />
      </Stack>
    );
  },
};
