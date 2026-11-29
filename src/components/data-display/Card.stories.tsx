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
  title: 'Components/Data Display/Card',
  component: Card,
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj;

const colors = ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] as const;
export const Cards: StoryObj<typeof Card> = {
  name: 'Card',
  render: function R() {
    const t = useT();
    return (
      <div className="grid max-w-[820px] grid-cols-1 gap-4 sm:grid-cols-2">
        {(['flat', 'outline', 'elevated', 'accent', 'hero', 'brand'] as const).map((v) => (
          <Card key={v} variant={v}>
            <CardHeader title={t('sample/title')} subtitle={v} action={<User className="size-5" />} />
            <p className="type-body-sm">{t('sample/body')}</p>
          </Card>
        ))}
        <Card variant="outline" pressable><CardHeader title="Pressable" subtitle="hover / press / focus" /></Card>
      </div>
    );
  },
};

export const Headers: StoryObj<typeof SectionHeader> = {
  name: 'Section header & key-value',
  render: function R() {
    const t = useT();
    return (
      <div className="flex max-w-[390px] flex-col gap-4">
        <SectionHeader title={t('sample/title')} action={<Link href="#" size="sm">{t('action/view-all')}</Link>} />
        <Card>
          <KeyValueRow label={t('field/phone')} value={<bdi dir="ltr">+20 101 234 5678</bdi>} numeric />
          <KeyValueRow label={t('field/governorate')} value={sx('الدقهلية')} />
          <KeyValueRow label={t('field/merchant-type')} value="T2" />
          <KeyValueRow label={t('loyalty/your-points')} value="1,370" numeric />
          <Button variant="secondary" size="sm">{t('action/edit')}</Button>
        </Card>
      </div>
    );
  },
};
