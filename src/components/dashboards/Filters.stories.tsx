import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/Filters & Scope',
  component: FilterBar,
} satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Filters: Story = {
  name: 'Filters, scope & queue',
  render: () => (
    <Phone>
      <Stack className="gap-4">
        <FilterBar />
        <FilterBar active={[sx('قيد المراجعة'), 'T2', sx('5 كم')]} />
        <ScopeSwitcher />
        <QueueHeader count={5} />
      </Stack>
    </Phone>
  ),
};
