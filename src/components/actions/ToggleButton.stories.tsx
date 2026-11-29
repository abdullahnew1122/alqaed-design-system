import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Bell, Star, Plus, Settings } from 'lucide-react';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { ToggleButton } from './ToggleButton';

const meta = {
  title: 'Components/Actions/Toggle Button',
  component: ToggleButton,
  args: { children: 'متصل', icon: <Star /> },
  parameters: { docs: { description: { component: 'Binary toggle exposing `aria-pressed`.' } } },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Showcase: Story = {
  render: () => (
    <Row>
      <ToggleButton icon={<Star />} size="sm">{sx('متصل')}</ToggleButton>
      <ToggleButton icon={<Star />}>{sx('متصل')}</ToggleButton>
      <ToggleButton icon={<Star />} defaultSelected>{sx('متصل')}</ToggleButton>
      <ToggleButton icon={<Settings />} isDisabled>{sx('معطّل')}</ToggleButton>
    </Row>
  ),
  play: async ({ canvasElement }) => {
    const [first] = within(canvasElement).getAllByRole('button');
    await expect(first).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(first);
    await expect(first).toHaveAttribute('aria-pressed', 'true');
  },
};
