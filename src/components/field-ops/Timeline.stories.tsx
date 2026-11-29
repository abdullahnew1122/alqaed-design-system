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
  title: 'Al-Qaed/Field Ops/Timeline',
  component: Timeline,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof Timeline>;
export default meta;
type Story = StoryObj;

export const MerchantTimeline: Story = {
  name: 'Timeline',
  render: () => (
    <div className="rounded-xl bg-surface p-6">
      <Timeline items={[
        { state: 'done', title: sx('تم التسجيل'), time: '20/11 · 09:10' },
        { state: 'done', title: sx('زيارة أولى'), time: '22/11 · 12:30' },
        { state: 'current', title: sx('طلب تكويد قيد المراجعة'), time: '26/11 · 10:30' },
        { state: 'upcoming', title: sx('اعتماد / رفض') },
      ]} />
    </div>
  ),
};
