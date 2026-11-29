import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/KPI Card',
  component: KPICard,
  parameters: { docs: { description: { component: 'Manager dashboards: KPIs, charts (with screen-reader tables), team rows, leaderboard, notifications, filters, scope switcher, approval queue header (Figma `11 · Dashboards & Management`).' } } },
  args: { label: 'زيارات النهارده', value: 128, delta: 12, target: 150 },
} satisfies Meta<typeof KPICard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { decorators: [(S) => <div className="max-w-[240px]"><S /></div>] };

export const Deltas: Story = {
  render: function R() {
    const t = useT();
    return (
      <div className="grid max-w-[760px] grid-cols-2 gap-3 md:grid-cols-3">
        <KPICard label={t('kpi/visits-today')} value={128} delta={12} target={150} />
        <KPICard label={t('kpi/coded')} value={34} delta={-8} spark={[9, 8, 7, 8, 6, 5, 6, 4]} />
        <KPICard label={t('kpi/online-now')} value={18} delta={0} suffix="/ 24" />
      </div>
    );
  },
};
