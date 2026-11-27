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
import { useT } from '../../i18n';
import { Store, Warehouse, Tractor } from 'lucide-react';

const meta = {
  title: 'Al-Qaed/Field Ops/Location Field',
  component: LocationField,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof LocationField>;
export default meta;
type Story = StoryObj;

export const Location: Story = {
  name: 'Location field',
  render: () => <Stack className="gap-4"><LocationField state="locating" /><LocationField state="located" /><LocationField state="denied" /></Stack>,
};
