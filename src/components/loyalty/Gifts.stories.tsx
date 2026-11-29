import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { PointsHero, PointsChip, WheelCard, ProductChip } from './Points';
import { LuckyWheel } from './LuckyWheel';
import { ScanFrame, ScanResult } from './Scan';
import { TransactionRow, GiftCard, GiftQR, Celebration } from './Rewards';
import { Button } from '../actions/Button';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Loyalty/Gifts',
  component: GiftCard,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof GiftCard>;
export default meta;
type Story = StoryObj;

export const Gifts: Story = {
  name: 'Gift cards',
  render: () => (
    <Stack className="gap-3">
      <GiftCard status="available" />
      <GiftCard status="pending" name={sx('تيشيرت بادي')} />
      <GiftCard status="redeemed" name={sx('كاب بادي')} date="20/11" />
      <GiftCard status="expired" name={sx('شنطة بادي')} date="01/10" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    await expect(buttons).toHaveLength(2); // only available + pending are pressable
    await userEvent.click(buttons[0]);
  },
};

export const QR: Story = {
  name: 'Gift QR',
  decorators: [(S) => <div className="max-w-none"><S /></div>],
  render: () => <Row className="items-start gap-6"><GiftQR /><GiftQR state="expired" /></Row>,
};

export const Celebrations: Story = {
  name: 'Celebration',
  decorators: [(S) => <div className="max-w-none"><S /></div>],
  render: () => <Row className="items-start gap-6"><Celebration type="win" /><Celebration type="unlocked" /></Row>,
};
