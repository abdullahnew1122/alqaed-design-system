import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Bell, Star, Plus, Settings } from 'lucide-react';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { FAB } from './FAB';

const meta = {
  title: 'Components/Actions/FAB',
  component: FAB,
  args: { styleVariant: 'accent' },
  parameters: { docs: { description: { component: '64px circular button centred in the bottom nav: Scan (loyalty) / New visit (work apps).' } } },
} satisfies Meta<typeof FAB>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Showcase: Story = {
  render: () => (
    <Row className="gap-6">
      <Cell label="accent"><FAB /></Cell>
      <Cell label="gradient"><FAB styleVariant="gradient" /></Cell>
      <Cell label="new visit"><FAB icon={<Plus strokeWidth={2.5} />} aria-label={sx('زيارة جديدة')} /></Cell>
      <Cell label="disabled"><FAB isDisabled /></Cell>
    </Row>
  ),
};
