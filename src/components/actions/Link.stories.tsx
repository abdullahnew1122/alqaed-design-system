import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Bell, Star, Plus, Settings } from 'lucide-react';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { Link } from './Link';

const meta = {
  title: 'Components/Actions/Link',
  component: Link,
  args: { children: 'عرض الكل', href: '#' },
  parameters: { docs: { description: { component: 'Inline / standalone link in accent text color. The chevron follows the reading direction.' } } },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Showcase: Story = {
  render: () => {
    const T = () => { const t = useT(); return <Row className="gap-6"><Link href="#">{t('action/view-all')}</Link><Link size="sm" href="#">{t('action/view-all')}</Link><Link showChevron={false} href="#">{t('action/edit')}</Link><Link isDisabled href="#">{t('action/view-all')}</Link></Row>; };
    return <T />;
  },
};
