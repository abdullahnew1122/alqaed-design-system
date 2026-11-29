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
  title: 'Al-Qaed/Field Ops/Visits & Approvals',
  component: VisitCard,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof VisitCard>;
export default meta;
type Story = StoryObj;

export const Visits: Story = {
  name: 'Visit cards (sync)',
  render: () => <Stack className="gap-3"><VisitCard sync="synced" /><VisitCard sync="pending" time="11:05" /><VisitCard sync="failed" time="11:40" onRetry={fn()} /></Stack>,
};

export const CodingRequests: Story = {
  name: 'Coding requests',
  render: () => <Stack className="gap-3"><CodingRequestCard status="pending" onApprove={fn()} onReject={fn()} /><CodingRequestCard status="approved" /><CodingRequestCard status="rejected" /></Stack>,
};

export const Approval: Story = {
  name: 'Approval bar',
  render: () => <Stack className="gap-4"><ApprovalBar onApprove={fn()} onReject={fn()} /><ApprovalBar isSubmitting /></Stack>,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getAllByRole('button', { name: /رفض|Reject/ })[0]);
    const confirm = c.getAllByRole('button', { name: /رفض|Reject/ })[0];
    await expect(confirm).toBeDisabled(); // reason required
    await userEvent.type(c.getByRole('textbox'), sx('المحل مقفول'));
    await expect(confirm).toBeEnabled();
  },
};
