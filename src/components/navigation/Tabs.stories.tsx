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
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  decorators: [(S) => <Phone className="overflow-hidden rounded-xl"><S /></Phone>],
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj;

export const TabsStory: Story = {
  name: 'Tabs',
  render: function R() {
    const t = useT();
    const items = [
      { id: 'mk', label: t('tab/marketing'), badge: 12, content: <p className="type-body-md">{t('tab/marketing')} — {t('sample/body')}</p> },
      { id: 'sl', label: t('tab/sales'), badge: 8, content: <p className="type-body-md">{t('tab/sales')} — {t('sample/body')}</p> },
    ];
    return (
      <Stack className="gap-8 rounded-xl bg-surface p-4">
        <Section title="Underline"><Tabs aria-label="team" items={items} /></Section>
        <Section title="Pill"><Tabs aria-label="period" variant="pill" items={[{ id: 'd', label: t('tab/today') }, { id: 'w', label: t('tab/week') }, { id: 'm', label: t('tab/month') }]} /></Section>
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const tabs = await within(canvasElement).findAllByRole('tab');
    await userEvent.click(tabs[1]);
    await expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
  },
};
