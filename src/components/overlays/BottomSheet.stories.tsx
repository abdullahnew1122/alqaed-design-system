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
  title: 'Components/Overlays/Bottom Sheet',
  component: BottomSheet,
  parameters: { docs: { description: { component: 'Bottom sheet, modal, alert dialog, menu, tooltip and calendar (Figma `07 · Overlays`). Focus is trapped, Esc / scrim tap closes, focus returns to the trigger.' } } },
  args: { title: 'فلترة', children: null },
} satisfies Meta<typeof BottomSheet>;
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

export const Interactive: Story = {
  render: function R() {
    const t = useT();
    return (
      <DialogTrigger>
        <Button startContent={<SlidersHorizontal className="size-5" />}>{t('action/filter')}</Button>
        <BottomSheet title={t('action/filter')} footer={<><Button variant="secondary" className="flex-1">{t('action/reset')}</Button><Button className="flex-[2]" slot="close">{t('action/apply')}</Button></>}>
          <FilterContent />
        </BottomSheet>
      </DialogTrigger>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    const dialog = await within(document.body).findByRole('dialog');
    await expect(dialog).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
  },
};

export const SheetTypes: Story = {
  name: 'Sheet types (inline preview)',
  render: function R() {
    const t = useT();
    return (
      <div className="grid max-w-[1200px] grid-cols-1 items-end gap-6 md:grid-cols-3">
        <BottomSheet inline title={t('action/filter')} footer={<Button fullWidth>{t('action/apply')}</Button>}><FilterContent /></BottomSheet>
        <BottomSheet inline><ScanResult result="success" className="p-0" /></BottomSheet>
        <BottomSheet inline title={t('sample/merchant')}>
          <div className="flex flex-col">
            {[[<Pencil key="a" />, t('action/edit')], [<FileCheck2 key="b" />, t('action/request-coding')], [<Share2 key="c" />, sx('مشاركة')]].map(([i, l], k) => (
              <button key={k} type="button" className="flex h-14 items-center gap-3 border-b border-line-subtle type-body-md [&_svg]:size-5">{i}{l}</button>
            ))}
          </div>
        </BottomSheet>
      </div>
    );
  },
};
