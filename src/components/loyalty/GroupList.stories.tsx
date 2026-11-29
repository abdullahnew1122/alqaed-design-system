import type { Meta, StoryObj } from '@storybook/react-vite';
import { GroupList, TransactionRow } from './Rewards';
import { EmptyState } from '../feedback/States';
import { Skeleton } from '../feedback/Skeleton';
import { Section, Stack } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/App Patterns/Group List',
  component: GroupList,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
  parameters: { docs: { description: { component: 'Redesign v2 rule: consecutive list rows sit together in one white card (radius 20) with dividers between them, instead of separate floating rows.' } } },
} satisfies Meta<typeof GroupList>;
export default meta;
type Story = StoryObj;

export const Transactions: Story = {
  name: 'Transactions (all row types)',
  render: () => (
    <GroupList aria-label="activity">
      <TransactionRow type="earn" points={4} date="26/11/2026 · 10:30" />
      <TransactionRow type="redeem" points={200} subtitle={sx('العجلة 2')} date="25/11/2026 · 18:02" />
      <TransactionRow type="gift" points={0} subtitle={sx('عند المندوب')} date="25/11/2026 · 13:05" />
      <TransactionRow type="pending-sync" points={4} date="26/11/2026 · 10:41" />
    </GroupList>
  ),
};

export const LoadingAndEmpty: Story = {
  name: 'Loading & empty',
  render: () => (
    <Stack className="gap-6">
      <Section title="Loading"><GroupList><div className="p-3"><Skeleton type="list-row" /></div><div className="p-3"><Skeleton type="list-row" /></div></GroupList></Section>
      <Section title="Empty"><GroupList><EmptyState context="generic" /></GroupList></Section>
    </Stack>
  ),
};
