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
  title: 'Al-Qaed/Loyalty/Points Hero',
  component: PointsHero,
  parameters: { docs: { description: { component: 'Merchant / client loyalty: points hero, wheels, lucky wheel, scanner, scan result, transactions, gifts, gift QR and celebration (Figma `08 · Loyalty`). Gold gradient is used generously only in this app.' } } },
  args: { balance: 1370, cyclePoints: 140, cycleTarget: 200, cycleNumber: 7 },
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof PointsHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: (args) => (
    <Stack className="gap-4">
      <Section title="Default"><PointsHero {...args} /></Section>
      <Section title="Near milestone"><PointsHero {...args} cyclePoints={128} /></Section>
      <Section title="Cycle complete"><PointsHero {...args} balance={1400} cyclePoints={200} /></Section>
      <Section title="New user (0)"><PointsHero {...args} balance={0} cyclePoints={0} cycleNumber={1} /></Section>
    </Stack>
  ),
};

export const LiveCountUp: Story = {
  name: 'Interaction · points added',
  render: function R(args) {
    const [b, setB] = useState(args.balance);
    const [c, setC] = useState(args.cyclePoints);
    return (
      <Stack className="gap-4">
        <PointsHero {...args} balance={b} cyclePoints={c} />
        <Row><Button onPress={() => { setB((x) => x + 4); setC((x) => Math.min(200, x + 4)); }}>{sx('+4 نقاط')}</Button><PointsChip points={4} /><PointsChip points={-200} /></Row>
      </Stack>
    );
  },
};
