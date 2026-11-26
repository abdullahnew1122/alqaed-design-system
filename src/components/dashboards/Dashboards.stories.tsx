import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/KPI Card',
  component: KPICard,
  subcomponents: { ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } as Record<string, React.ComponentType<any>>,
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

export const Team: Story = {
  name: 'Team & leaderboard',
  render: () => (
    <Phone>
      <Stack className="gap-6">
        <Section title="Team member row">
          <div className="rounded-xl bg-surface p-2"><TeamMemberRow presence="online" /><TeamMemberRow presence="offline" name="منى سعيد" role="مندوب مبيعات" kpi={3} /></div>
        </Section>
        <Section title="Leaderboard">
          <div className="flex flex-col gap-1">
            <LeaderboardRow rank={1} score={312} name="أحمد محمود" />
            <LeaderboardRow rank={2} score={280} name="منى سعيد" />
            <LeaderboardRow rank={3} score={244} name="خالد حسن" />
            <LeaderboardRow rank={7} score={150} name="أنت" isMe />
          </div>
        </Section>
      </Stack>
    </Phone>
  ),
};

export const Notifications: Story = {
  render: () => (
    <Phone>
      <div className="overflow-hidden rounded-xl bg-surface">
        <NotificationItem type="coding" title="طلب تكويد جديد" body="محل الأمانة للأعلاف محتاج اعتماد." />
        <NotificationItem type="gift" title="هديتك جاهزة" body="شنطة بادي مستنياك عند المندوب." time="09:12" />
        <NotificationItem type="points" title="تم إضافة 4 نقاط" isRead time="أمس" />
        <NotificationItem type="system" title="تحديث جديد للتطبيق" isRead time="24/11" />
      </div>
    </Phone>
  ),
};

export const Filters: Story = {
  name: 'Filters, scope & queue',
  render: () => (
    <Phone>
      <Stack className="gap-4">
        <FilterBar />
        <FilterBar active={['قيد المراجعة', 'T2', '5 كم']} />
        <ScopeSwitcher />
        <QueueHeader count={5} />
      </Stack>
    </Phone>
  ),
};
