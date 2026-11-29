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
  title: 'Components/Selection/Switch',
  component: Switch,
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Switches: StoryObj<typeof Switch> = {
  name: 'Switch',
  render: () => (
    <Stack className="gap-1">
      <Switch>{sx('الإشعارات')}</Switch>
      <Switch defaultSelected>{sx('متصل الآن')}</Switch>
      <Switch size="sm" defaultSelected>Small</Switch>
      <Switch isDisabled>Disabled</Switch>
      <Switch isDisabled defaultSelected>Disabled + on</Switch>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getAllByRole('switch')[0];
    await userEvent.click(sw);
    await expect(sw).toBeChecked();
  },
};
