import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/Team & Leaderboard',
  component: TeamMemberRow,
} satisfies Meta<typeof TeamMemberRow>;
export default meta;
type Story = StoryObj;

export const Team: Story = {
  name: 'Team & leaderboard',
  render: () => (
    <Phone>
      <Stack className="gap-6">
        <Section title="Team member row">
          <div className="rounded-xl bg-surface p-2"><TeamMemberRow presence="online" /><TeamMemberRow presence="offline" name={sx('منى سعيد')} role={sx('مندوب مبيعات')} kpi={3} /></div>
        </Section>
        <Section title="Leaderboard">
          <div className="flex flex-col gap-1">
            <LeaderboardRow rank={1} score={312} name={sx('أحمد محمود')} />
            <LeaderboardRow rank={2} score={280} name={sx('منى سعيد')} />
            <LeaderboardRow rank={3} score={244} name={sx('خالد حسن')} />
            <LeaderboardRow rank={7} score={150} name={sx('أنت')} isMe />
          </div>
        </Section>
      </Stack>
    </Phone>
  ),
};
