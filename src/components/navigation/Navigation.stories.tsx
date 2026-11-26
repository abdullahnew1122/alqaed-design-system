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
  subcomponents: { StatusBar, BottomNav, NavItem, Tabs, Stepper, PageHeader, PaginationDots } as Record<string, React.ComponentType<any>>,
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

export const BottomNavigation: Story = {
  name: 'Bottom nav',
  render: function R() {
    const [a, setA] = useState(0);
    return (
      <Stack className="gap-10 pt-8">
        <Section title="Loyalty · scan FAB"><BottomNav app="loyalty" active={a} onChange={setA} /></Section>
        <Section title="Field · new visit FAB"><BottomNav app="field" active={1} /></Section>
        <Section title="Manager · no FAB"><BottomNav app="manager" active={2} /></Section>
        <Section title="Nav item"><div className="flex w-60 bg-nav-bg"><NavItem icon={<Home />} label="الرئيسية" isActive /><NavItem icon={<Home />} label="الرئيسية" badge={4} /></div></Section>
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

export const StepperStory: Story = {
  name: 'Stepper',
  render: function R() {
    const t = useT();
    const steps = [t('step/merchant'), t('step/location'), t('step/photos'), t('step/review')];
    return (
      <Stack className="gap-8 rounded-xl bg-surface p-4">
        <Stepper steps={steps} current={0} />
        <Stepper steps={steps} current={2} />
        <Stepper steps={steps} current={2} errorAt={1} />
        <Stepper steps={steps} current={4} />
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
