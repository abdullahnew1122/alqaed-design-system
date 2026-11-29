import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KPICard, ChartCard, TeamMemberRow, LeaderboardRow, NotificationItem, FilterBar, ScopeSwitcher, QueueHeader } from './Dashboards';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Dashboards/Notification Item',
  component: NotificationItem,
} satisfies Meta<typeof NotificationItem>;
export default meta;
type Story = StoryObj;

export const Notifications: Story = {
  render: () => (
    <Phone>
      <div className="overflow-hidden rounded-xl bg-surface">
        <NotificationItem type="coding" title={sx('طلب تكويد جديد')} body={sx('محل الأمانة للأعلاف محتاج اعتماد.')} />
        <NotificationItem type="gift" title={sx('هديتك جاهزة')} body={sx('شنطة بادي مستنياك عند المندوب.')} time="09:12" />
        <NotificationItem type="points" title={sx('تم إضافة 4 نقاط')} isRead time={sx('أمس')} />
        <NotificationItem type="system" title={sx('تحديث جديد للتطبيق')} isRead time="24/11" />
      </div>
    </Phone>
  ),
};
