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
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Data Display/Badge',
  component: Badge,
  subcomponents: { MerchantStatus, CountBadge } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Status labels. Every status badge carries an icon as well as color. Figma `Badge` (Color × Variant × Size), `Merchant Status`, `Count Badge`.' } } },
  args: { children: 'قيد المراجعة', color: 'warning', variant: 'soft', size: 'md' },
  argTypes: {
    color: { control: 'inline-radio', options: ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] },
    variant: { control: 'inline-radio', options: ['soft', 'solid', 'outline'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const colors = ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] as const;
export const Matrix: Story = {
  name: 'Color × variant',
  render: () => (
    <Stack className="gap-4">
      {(['soft', 'solid', 'outline'] as const).map((v) => (
        <Section key={v} title={v}><Row>{colors.map((c) => <Badge key={c} color={c} variant={v}>{c}</Badge>)}</Row></Section>
      ))}
      <Section title="sm"><Row>{colors.map((c) => <Badge key={c} color={c} size="sm">{c}</Badge>)}</Row></Section>
    </Stack>
  ),
};

export const MerchantStatuses: Story = {
  name: 'Merchant status',
  render: () => <Row><MerchantStatus status="registered" /><MerchantStatus status="pending" /><MerchantStatus status="coded" /></Row>,
};

export const CountBadges: Story = {
  name: 'Count badge',
  render: () => (
    <Row className="gap-8">
      <Cell label="dot"><CountBadge aria-label="new"><Bell className="size-6" /></CountBadge></Cell>
      <Cell label="count"><CountBadge count={5}><Bell className="size-6" /></CountBadge></Cell>
      <Cell label="max 99+"><CountBadge count={240}><Bell className="size-6" /></CountBadge></Cell>
    </Row>
  ),
};

export const Avatars: StoryObj<typeof Avatar> = {
  name: 'Avatar',
  render: () => (
    <Stack className="gap-6">
      <Section title="Sizes · initials"><Row>{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => <Avatar key={s} size={s} name="أحمد محمود" />)}</Row></Section>
      <Section title="Types"><Row><Avatar name="أحمد محمود" /><Avatar icon={<Store />} /><Avatar /><Avatar name="Sara Ali" /></Row></Section>
      <Section title="Presence"><Row><Avatar name="أحمد محمود" presence="online" size="lg" /><Avatar name="منى سعيد" presence="idle" size="lg" /><Avatar name="خالد حسن" presence="offline" size="lg" /></Row></Section>
      <Section title="Group"><AvatarGroup people={['أحمد محمود', 'منى سعيد', 'خالد حسن', 'سارة علي', 'محمد فتحي', 'هبة طارق'].map((name) => ({ name }))} /></Section>
    </Stack>
  ),
};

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
        <ListItem leading={<Globe />} title="اللغة" trailing={<span className="type-body-sm text-fg-secondary">العربية</span>} onPress={() => {}} />
        <Divider type="inset" />
        <ListItem leading={<Moon />} title="الوضع الليلي" subtitle="حسب إعدادات الجهاز" trailing="chevron" onPress={() => {}} />
        <Divider type="inset" />
        <ListItem leading={<Settings />} title="الإعدادات" trailing="chevron" onPress={() => {}} />
        <Divider />
        <ListItem leading={<LogOut className="text-status-negative-solid" />} title={<span className="text-fg-negative">{t('action/logout')}</span>} onPress={() => {}} />
      </div>
    );
  },
};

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
          <KeyValueRow label={t('field/governorate')} value="الدقهلية" />
          <KeyValueRow label={t('field/merchant-type')} value="T2" />
          <KeyValueRow label={t('loyalty/your-points')} value="1,370" numeric />
          <Button variant="secondary" size="sm">{t('action/edit')}</Button>
        </Card>
      </div>
    );
  },
};
