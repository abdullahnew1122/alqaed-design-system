import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Bell, Star, Plus, Settings } from 'lucide-react';
import { Section, Row, Stack, Cell } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { IconButton } from './IconButton';

const meta = {
  title: 'Components/Actions/Icon Button',
  component: IconButton,
  args: { 'aria-label': 'الإشعارات', children: <Bell />, variant: 'ghost', size: 'md' },
  argTypes: { variant: { control: 'inline-radio', options: ['solid', 'soft', 'outline', 'ghost'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, children: { control: false } },
  parameters: { docs: { description: { component: 'Round touch target with icon swap. Ghost in app bars, Soft for toolbars, Solid for emphasis. Requires `aria-label`.' } } },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Showcase: Story = {
  render: () => (
    <Stack>
      {(['solid', 'soft', 'outline', 'ghost'] as const).map((v) => (
        <Section key={v} title={v}>
          <Row>
            {(['sm', 'md', 'lg'] as const).map((s) => <IconButton key={s} aria-label={sx('الإشعارات')} variant={v} size={s}><Bell /></IconButton>)}
            <IconButton aria-label={sx('الإشعارات')} variant={v} isDisabled><Bell /></IconButton>
          </Row>
        </Section>
      ))}
    </Stack>
  ),
};
