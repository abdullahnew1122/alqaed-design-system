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

const meta = {
  title: 'Al-Qaed/Loyalty/Scan',
  component: ScanFrame,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof ScanFrame>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Scanner: Story = {
  name: 'Scan frame',
  decorators: [(S) => <div className="max-w-none"><S /></div>],
  render: () => (
    <div className="grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
      <ScanFrame state="scanning" />
      <ScanFrame state="valid" />
      <ScanFrame state="invalid" />
    </div>
  ),
};

export const ScanResults: Story = {
  name: 'Scan result',
  decorators: [(S) => <div className="max-w-none"><S /></div>],
  render: () => (
    <div className="grid max-w-[1000px] grid-cols-1 gap-4 md:grid-cols-3">
      <ScanResult result="success" />
      <ScanResult result="already-scanned" />
      <ScanResult result="invalid" />
    </div>
  ),
};
