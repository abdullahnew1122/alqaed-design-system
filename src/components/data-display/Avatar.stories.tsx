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
  title: 'Components/Data Display/Avatar',
  component: Avatar,
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj;

const colors = ['neutral', 'accent', 'positive', 'warning', 'negative', 'info'] as const;
export const Avatars: StoryObj<typeof Avatar> = {
  name: 'Avatar',
  render: () => (
    <Stack className="gap-6">
      <Section title="Sizes · initials"><Row>{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => <Avatar key={s} size={s} name={sx('أحمد محمود')} />)}</Row></Section>
      <Section title="Types"><Row><Avatar name={sx('أحمد محمود')} /><Avatar icon={<Store />} /><Avatar /><Avatar name="Sara Ali" /></Row></Section>
      <Section title="Presence"><Row><Avatar name={sx('أحمد محمود')} presence="online" size="lg" /><Avatar name={sx('منى سعيد')} presence="idle" size="lg" /><Avatar name={sx('خالد حسن')} presence="offline" size="lg" /></Row></Section>
      <Section title="Group"><AvatarGroup people={[sx('أحمد محمود'), sx('منى سعيد'), sx('خالد حسن'), sx('سارة علي'), sx('محمد فتحي'), sx('هبة طارق')].map((name) => ({ name }))} /></Section>
    </Stack>
  ),
};
