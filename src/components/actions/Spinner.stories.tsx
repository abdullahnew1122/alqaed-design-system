import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Bell, Star, Plus, Settings } from 'lucide-react';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT } from '../../i18n';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Actions/Spinner',
  component: Spinner,
  args: { size: 'md', tone: 'accent' },
  parameters: { docs: { description: { component: 'Inline loading indicator. Prefer Skeleton for content loading.' } } },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Showcase: Story = {
  render: () => (
    <Stack>
      {(['accent', 'neutral', 'inverse'] as const).map((tone) => (
        <Row key={tone} className={tone === 'inverse' ? 'w-fit rounded-lg bg-inverse p-3' : ''}>
          {(['sm', 'md', 'lg'] as const).map((s) => <Spinner key={s} size={s} tone={tone} />)}
        </Row>
      ))}
    </Stack>
  ),
};
