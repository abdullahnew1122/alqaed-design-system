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
  title: 'Al-Qaed/Field Ops/Photo Tile',
  component: PhotoTile,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof PhotoTile>;
export default meta;
type Story = StoryObj;

export const Photos: Story = {
  name: 'Photo tiles',
  render: () => <Row><PhotoTile state="empty" /><PhotoTile state="uploading" progress={64} /><PhotoTile state="uploaded" /><PhotoTile state="failed" /></Row>,
};
