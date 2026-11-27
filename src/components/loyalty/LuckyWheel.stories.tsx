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
  title: 'Al-Qaed/Loyalty/Lucky Wheel',
  component: LuckyWheel,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof LuckyWheel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Wheels: Story = {
  name: 'Wheel cards',
  render: () => <Row><WheelCard index={1} state="played" /><WheelCard index={2} state="ready" /><WheelCard index={3} state="locked" pointsRemaining={30} /></Row>,
};

export const Wheel: Story = {
  name: 'Lucky wheel',
  decorators: [(S) => <div className="py-4"><S /></div>],
  render: () => (
    <Row className="items-start gap-10">
      <LuckyWheel size={280} onSpin={() => '0'} />
      <LuckyWheel size={200} isDisabled />
    </Row>
  ),
};
