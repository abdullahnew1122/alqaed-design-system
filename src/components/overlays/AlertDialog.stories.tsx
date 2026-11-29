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
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Overlays/Alert Dialog',
  component: AlertDialog,
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj;

function FilterContent() {
  const t = useT();
  return (
    <div className="flex flex-col gap-6">
      <ChipGroup label={t('field/merchant-type')} items={[{ id: 't2', label: 'T2' }, { id: 't3', label: 'T3' }, { id: 'f', label: t('merchant/farm') }]} defaultSelectedKeys={['t2']} />
      <Slider label={t('kpi/distance')} unit={t('unit/km')} defaultValue={5} maxValue={20} />
    </div>
  );
}

export const AlertDialogs: Story = {
  name: 'Alert dialog',
  render: function R() {
    const t = useT();
    return (
      <Stack>
        <Row className="items-start gap-6">
          <AlertDialog inline title={sx('اعتماد التكويد؟')} description={sx('التاجر هيبقى عميل ولاء وهيقدر يجمع نقاط.')} />
          <AlertDialog inline tone="destructive" title={sx('رفض طلب التكويد؟')} description={sx('هيتبعت للمندوب سبب الرفض.')} />
        </Row>
        <DialogTrigger>
          <Button variant="destructive">{t('action/reject')}</Button>
          <AlertDialog tone="destructive" title={sx('رفض طلب التكويد؟')} description={sx('الإجراء ده مايتلغيش.')} onConfirm={fn()} />
        </DialogTrigger>
      </Stack>
    );
  },
};
