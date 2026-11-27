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
  title: 'Components/Overlays/Modal',
  component: Modal,
} satisfies Meta<typeof Modal>;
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

export const ModalStory: Story = {
  name: 'Modal (gift QR)',
  render: function R() {
    const t = useT();
    return (
      <DialogTrigger>
        <Button>{t('action/redeem')}</Button>
        <Modal title={t('loyalty/gift-name')}>
          <div className="flex justify-center"><GiftQR className="shadow-none p-0 w-auto" /></div>
        </Modal>
      </DialogTrigger>
    );
  },
};
