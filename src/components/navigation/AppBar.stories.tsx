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
import { useT } from '../../i18n';
import { Home } from 'lucide-react';

const meta = {
  title: 'Components/Navigation/App Bar',
  component: AppBar,
  parameters: { docs: { description: { component: 'App shell: status bar, app bar (gold in Loyalty, ink in Marketing, green in Sales — switch Brand in the toolbar), bottom nav with FAB, tabs, stepper, page header. Figma `06 · Navigation & App Shell`. Back arrows mirror in RTL.' } } },
  args: { type: 'home', notifications: 3 },
  argTypes: { type: { control: 'inline-radio', options: ['home', 'page', 'search'] } },
  decorators: [(S) => <Phone className="overflow-hidden rounded-xl"><S /></Phone>],
} satisfies Meta<typeof AppBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Types: Story = {
  render: function R() {
    const t = useT();
    return (
      <Stack className="gap-4">
        <div className="overflow-hidden rounded-xl"><StatusBar /><AppBar type="home" notifications={3} /></div>
        <div className="overflow-hidden rounded-xl"><AppBar type="page" title={t('nav/merchants')} onBack={() => {}} actions={<IconButton aria-label="more" className="text-current"><MoreVertical /></IconButton>} /></div>
        <div className="overflow-hidden rounded-xl"><AppBar type="search" onBack={() => {}} /></div>
        <div className="overflow-hidden rounded-xl bg-canvas"><AppBar type="page" branded={false} title={t('nav/profile')} onBack={() => {}} /></div>
      </Stack>
    );
  },
};

export const Header: Story = {
  name: 'Page header & dots',
  render: function R() {
    const t = useT();
    return (
      <Stack className="gap-6">
        <PageHeader title={t('sample/merchant')} subtitle={t('sample/address')} onBack={() => {}} actions={<IconButton aria-label="share" variant="outline" size="sm"><Share2 /></IconButton>} />
        <PaginationDots count={3} active={1} />
      </Stack>
    );
  },
};
