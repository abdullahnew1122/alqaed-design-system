import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bell, Settings, LogOut, Globe, Moon, User, Store } from 'lucide-react';
import { Badge, MerchantStatus, CountBadge } from './Badge';
import { Avatar, AvatarGroup } from './Avatar';
import { Divider } from './Divider';
import { ListItem } from './ListItem';
import { Card, CardHeader, SectionHeader, KeyValueRow } from './Card';
import { Switch } from '../selection/Switch';
import { Link } from '../actions/Link';
import { Button } from '../actions/Button';
import { Section, Stack, Row, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Data Display/List Item',
  component: ListItem,
} satisfies Meta<typeof ListItem>;
export default meta;
type Story = StoryObj;

const colors = ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] as const;
export const Lists: StoryObj<typeof ListItem> = {
  name: 'List item + divider',
  render: function R() {
    const t = useT();
    return (
      <div className="max-w-[390px] overflow-hidden rounded-xl bg-surface">
        <ListItem leading={<Avatar name={t('sample/person')} />} title={t('sample/person')} subtitle={t('role/promoter')} trailing="chevron" onPress={() => {}} />
        <Divider type="inset" />
        <ListItem leading={<Bell />} title={t('nav/notifications')} trailing={<Switch aria-label={t('nav/notifications')} defaultSelected />} />
        <Divider type="inset" />
        <ListItem leading={<Globe />} title={sx('اللغة')} trailing={<span className="type-body-sm text-fg-secondary">{sx('العربية')}</span>} onPress={() => {}} />
        <Divider type="inset" />
        <ListItem leading={<Moon />} title={sx('الوضع الليلي')} subtitle={sx('حسب إعدادات الجهاز')} trailing="chevron" onPress={() => {}} />
        <Divider type="inset" />
        <ListItem leading={<Settings />} title={sx('الإعدادات')} trailing="chevron" onPress={() => {}} />
        <Divider />
        <ListItem leading={<LogOut className="text-status-negative-solid" />} title={<span className="text-fg-negative">{t('action/logout')}</span>} onPress={() => {}} />
      </div>
    );
  },
};
