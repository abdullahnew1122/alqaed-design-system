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
  title: 'Components/Data Display/Badge',
  component: Badge,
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

const colors = ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] as const;
export const Playground: Story = {};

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
