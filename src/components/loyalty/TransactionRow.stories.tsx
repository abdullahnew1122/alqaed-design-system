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
  title: 'Al-Qaed/Loyalty/Transaction Row',
  component: TransactionRow,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof TransactionRow>;
export default meta;
type Story = StoryObj;

export const Transactions: Story = {
  name: 'Transaction rows',
  render: () => (
    <Stack className="gap-2">
      <TransactionRow type="earn" points={4} date="26/11 · 10:30" />
      <TransactionRow type="earn" points={8} subtitle={sx('بادي 100 كيلو')} date="25/11" />
      <TransactionRow type="redeem" points={200} subtitle={sx('لف العجلة')} date="24/11" />
      <TransactionRow type="gift" points={0} date="20/11" />
      <TransactionRow type="pending-sync" points={4} date={sx('الآن')} />
    </Stack>
  ),
};
