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
  title: 'Al-Qaed/Loyalty/Points & Product Chips',
  component: ProductChip,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof ProductChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Products: Story = {
  name: 'Product & points chips',
  render: () => <Row><ProductChip product="50" points={4} /><ProductChip product="100" points={8} /><ProductChip /><PointsChip points={4} /><PointsChip points={-200} /></Row>,
};
