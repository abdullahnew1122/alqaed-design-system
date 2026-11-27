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
  title: 'Components/Selection/Segmented Control',
  component: SegmentedControl,
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Segmented: StoryObj<typeof SegmentedControl> = {
  name: 'Segmented control',
  render: function R() {
    const t = useT();
    return (
      <Stack className="max-w-[390px] gap-4">
        <SegmentedControl aria-label="period" items={[{ id: 'd', label: t('tab/today'), icon: <Calendar /> }, { id: 'w', label: t('tab/week'), icon: <CalendarDays /> }, { id: 'm', label: t('tab/month'), icon: <CalendarRange /> }]} />
        <SegmentedControl aria-label="team" items={[{ id: 'mk', label: t('tab/marketing') }, { id: 'sl', label: t('tab/sales') }]} />
      </Stack>
    );
  },
};
