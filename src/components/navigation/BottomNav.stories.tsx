import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { MoreVertical, Share2 } from 'lucide-react';
import { AppBar, StatusBar, PageHeader, PaginationDots } from './AppShell';
import { BottomNav, NavItem } from './BottomNav';
import { Tabs } from './Tabs';
import { Stepper } from './Stepper';
import { IconButton } from '../actions/IconButton';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT, sx } from '../../i18n';
import { Home } from 'lucide-react';

const meta = {
  title: 'Components/Navigation/Bottom Nav',
  component: BottomNav,
  decorators: [(S) => <Phone className="overflow-hidden rounded-xl"><S /></Phone>],
} satisfies Meta<typeof BottomNav>;
export default meta;
type Story = StoryObj;

export const BottomNavigation: Story = {
  name: 'Bottom nav',
  render: function R() {
    const [a, setA] = useState(0);
    return (
      <Stack className="gap-10 pt-8">
        <Section title="Loyalty · scan FAB"><BottomNav app="loyalty" active={a} onChange={setA} /></Section>
        <Section title="Field · new visit FAB"><BottomNav app="field" active={1} /></Section>
        <Section title="Manager · no FAB"><BottomNav app="manager" active={2} /></Section>
        <Section title="Nav item"><div className="flex w-60 bg-nav-bg"><NavItem icon={<Home />} label={sx('الرئيسية')} isActive /><NavItem icon={<Home />} label={sx('الرئيسية')} badge={4} /></div></Section>
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const navs = within(canvasElement).getAllByRole('navigation');
    const items = within(navs[0]).getAllByRole('button');
    await userEvent.click(items[1]);
    await expect(items[1]).toHaveAttribute('aria-current', 'page');
  },
};
