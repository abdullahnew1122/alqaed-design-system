import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/Chart Card',
  component: ChartCard,
} satisfies Meta<typeof ChartCard>;
export default meta;
type Story = StoryObj;

export const Charts: Story = {
  render: function R() {
    const t = useT();
    return (
      <div className="grid max-w-[1100px] grid-cols-1 gap-4 md:grid-cols-3">
        <ChartCard title={t('kpi/visits-today')} type="bar" />
        <ChartCard title={t('tab/week')} type="line" />
        <ChartCard title={t('field/merchant-type')} type="donut" />
      </div>
    );
  },
};
