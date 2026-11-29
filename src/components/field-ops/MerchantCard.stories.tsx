import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { useState } from 'react';
import { MerchantCard, MerchantHeader } from './Merchant';
import { ShiftCard, OnlineToggle } from './Shift';
import { VisitCard, CodingRequestCard, ApprovalBar, PhotoTile, LocationField, Timeline } from './Visits';
import { Stepper } from '../navigation/Stepper';
import { TextField } from '../forms/TextField';
import { Button } from '../actions/Button';
import { RadioGroup, RadioCard } from '../selection/Radio';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { Store, Warehouse, Tractor } from 'lucide-react';

const meta = {
  title: 'Al-Qaed/Field Ops/Merchant Card',
  component: MerchantCard,
  parameters: { docs: { description: { component: 'Marketing & sales field components (Figma `09 · Field Ops`). Switch Brand to Sales in the toolbar to see the green app.' } } },
  args: { status: 'coded', type: 't2', distanceKm: 1.2 },
  argTypes: { status: { control: 'inline-radio', options: ['registered', 'pending', 'coded'] }, type: { control: 'inline-radio', options: ['t2', 't3', 'farm'] } },
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof MerchantCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Statuses: Story = {
  render: () => (
    <Stack className="gap-3">
      <MerchantCard status="registered" type="t3" distanceKm={0.4} />
      <MerchantCard status="pending" type="t2" distanceKm={2.1} name={sx('محل النور للأعلاف')} />
      <MerchantCard status="coded" type="farm" distanceKm={7.8} name={sx('مزرعة الحاج سعيد للدواجن والماشية')} address={sx('طلخا، الدقهلية')} />
    </Stack>
  ),
};

export const Header: Story = {
  name: 'Merchant header',
  render: () => <Stack className="gap-4"><MerchantHeader status="registered" /><MerchantHeader status="coded" type="farm" name={sx('مزرعة الحاج سعيد')} /></Stack>,
};
