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
  title: 'Al-Qaed/Loyalty/Points Hero',
  component: PointsHero,
  subcomponents: { PointsChip, WheelCard, LuckyWheel, ScanFrame, ScanResult, ProductChip, TransactionRow, GiftCard, GiftQR, Celebration } as Record<string, React.ComponentType<any>>,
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
        <Row><Button onPress={() => { setB((x) => x + 4); setC((x) => Math.min(200, x + 4)); }}>+4 نقاط</Button><PointsChip points={4} /><PointsChip points={-200} /></Row>
      </Stack>
    );
  },
};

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

export const Products: Story = {
  name: 'Product & points chips',
  render: () => <Row><ProductChip product="50" points={4} /><ProductChip product="100" points={8} /><ProductChip /><PointsChip points={4} /><PointsChip points={-200} /></Row>,
};

export const Transactions: Story = {
  name: 'Transaction rows',
  render: () => (
    <Stack className="gap-2">
      <TransactionRow type="earn" points={4} date="26/11 · 10:30" />
      <TransactionRow type="earn" points={8} subtitle="بادي 100 كيلو" date="25/11" />
      <TransactionRow type="redeem" points={200} subtitle="لف العجلة" date="24/11" />
      <TransactionRow type="gift" points={0} date="20/11" />
      <TransactionRow type="pending-sync" points={4} date="الآن" />
    </Stack>
  ),
};

export const Gifts: Story = {
  name: 'Gift cards',
  render: () => (
    <Stack className="gap-3">
      <GiftCard status="available" />
      <GiftCard status="pending" name="تيشيرت بادي" />
      <GiftCard status="redeemed" name="كاب بادي" date="20/11" />
      <GiftCard status="expired" name="شنطة بادي" date="01/10" />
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
