import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { parseDate } from '@internationalized/date';
import { Pencil, FileCheck2, Trash2, Share2, MoreVertical, Info, SlidersHorizontal } from 'lucide-react';
import { BottomSheet, Modal, AlertDialog, Menu, MenuItem, MenuPanel, Tooltip, DialogTrigger } from './Overlays';
import { Calendar } from './Calendar';
import { Button } from '../actions/Button';
import { IconButton } from '../actions/IconButton';
import { ScanResult } from '../loyalty/Scan';
import { GiftQR } from '../loyalty/Rewards';
import { ChipGroup } from '../selection/Chip';
import { Slider } from '../selection/Slider';
import { Section, Stack, Row } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Overlays/Calendar',
  component: Calendar,
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;

function FilterContent() {
  const t = useT();
  return (
    <div className="flex flex-col gap-6">
      <ChipGroup label={t('field/merchant-type')} items={[{ id: 't2', label: 'T2' }, { id: 't3', label: 'T3' }, { id: 'f', label: t('merchant/farm') }]} defaultSelectedKeys={['t2']} />
      <Slider label={t('kpi/distance')} unit={t('unit/km')} defaultValue={5} maxValue={20} />
    </div>
  );
}

export const CalendarStory: Story = {
  name: 'Calendar',
  render: () => (
    <Row className="items-start gap-6">
      <Section title="Default (week starts Saturday)"><Calendar aria-label="date" defaultValue={parseDate('2026-11-26')} /></Section>
      <Section title="Min / max + unavailable"><Calendar aria-label="date" defaultValue={parseDate('2026-11-26')} minValue={parseDate('2026-11-10')} maxValue={parseDate('2026-11-30')} isDateUnavailable={(d) => d.day % 7 === 0} /></Section>
    </Row>
  ),
};
