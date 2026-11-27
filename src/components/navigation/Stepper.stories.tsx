import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { MoreVertical, Share2 } from 'lucide-react';
import { AppBar, StatusBar, PageHeader, PaginationDots } from './AppShell';
import { BottomNav, NavItem } from './BottomNav';
import { Tabs } from './Tabs';
import { Stepper, StepItem } from './Stepper';
import { IconButton } from '../actions/IconButton';
import { Section, Stack, Phone } from '../../stories/helpers';
import { useT } from '../../i18n';
import { Home } from 'lucide-react';

const meta = {
  title: 'Components/Navigation/Stepper',
  component: Stepper,
  decorators: [(S) => <Phone className="overflow-hidden rounded-xl"><S /></Phone>],
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj;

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

export const StepItems: Story = {
  name: 'Step item (Done / Current / Upcoming / Error)',
  render: () => (
    <ol className="flex gap-6 rounded-xl bg-surface p-4">
      <StepItem index={1} label="Done" state="done" />
      <StepItem index={2} label="Current" state="current" />
      <StepItem index={3} label="Upcoming" state="upcoming" />
      <StepItem index={4} label="Error" state="error" />
    </ol>
  ),
};
