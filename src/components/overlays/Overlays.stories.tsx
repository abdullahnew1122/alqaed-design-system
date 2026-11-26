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
  title: 'Components/Overlays/Bottom Sheet',
  component: BottomSheet,
  subcomponents: { Modal, AlertDialog, Menu, MenuItem, Tooltip, Calendar } as Record<string, React.ComponentType<any>>,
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
            {[[<Pencil key="a" />, t('action/edit')], [<FileCheck2 key="b" />, t('action/request-coding')], [<Share2 key="c" />, 'مشاركة']].map(([i, l], k) => (
              <button key={k} type="button" className="flex h-14 items-center gap-3 border-b border-line-subtle type-body-md [&_svg]:size-5">{i}{l}</button>
            ))}
          </div>
        </BottomSheet>
      </div>
    );
  },
};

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

export const AlertDialogs: Story = {
  name: 'Alert dialog',
  render: function R() {
    const t = useT();
    return (
      <Stack>
        <Row className="items-start gap-6">
          <AlertDialog inline title="اعتماد التكويد؟" description="التاجر هيبقى عميل ولاء وهيقدر يجمع نقاط." />
          <AlertDialog inline tone="destructive" title="رفض طلب التكويد؟" description="هيتبعت للمندوب سبب الرفض." />
        </Row>
        <DialogTrigger>
          <Button variant="destructive">{t('action/reject')}</Button>
          <AlertDialog tone="destructive" title="رفض طلب التكويد؟" description="الإجراء ده مايتلغيش." onConfirm={fn()} />
        </DialogTrigger>
      </Stack>
    );
  },
};

export const Menus: Story = {
  name: 'Menu',
  render: function R() {
    const t = useT();
    return (
      <Row className="items-start gap-10">
        <MenuPanel aria-label="actions" selectionMode="single" defaultSelectedKeys={['edit']}>
          <MenuItem id="edit" icon={<Pencil />}>{t('action/edit')}</MenuItem>
          <MenuItem id="coding" icon={<FileCheck2 />}>{t('action/request-coding')}</MenuItem>
          <MenuItem id="share" icon={<Share2 />} isDisabled>مشاركة</MenuItem>
          <MenuItem id="delete" icon={<Trash2 />} isDestructive>{t('action/delete')}</MenuItem>
        </MenuPanel>
        <Menu aria-label="merchant actions" trigger={<IconButton aria-label="more" variant="outline"><MoreVertical /></IconButton>}>
          <MenuItem icon={<Pencil />}>{t('action/edit')}</MenuItem>
          <MenuItem icon={<FileCheck2 />}>{t('action/request-coding')}</MenuItem>
          <MenuItem icon={<Trash2 />} isDestructive>{t('action/delete')}</MenuItem>
        </Menu>
      </Row>
    );
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'more' }));
    await expect(await within(document.body).findAllByRole('menu')).toHaveLength(2);
    await userEvent.keyboard('{Escape}');
  },
};

export const Tooltips: Story = {
  name: 'Tooltip',
  render: () => (
    <Row className="gap-8 py-12">
      <Tooltip content="النقاط بتتحسب على كل شكارة"><IconButton aria-label="info" variant="soft"><Info /></IconButton></Tooltip>
      <Tooltip content="Bottom placement" placement="bottom"><Button variant="secondary">Hover me</Button></Tooltip>
    </Row>
  ),
};

export const CalendarStory: Story = {
  name: 'Calendar',
  render: () => (
    <Row className="items-start gap-6">
      <Section title="Default (week starts Saturday)"><Calendar aria-label="date" defaultValue={parseDate('2026-11-26')} /></Section>
      <Section title="Min / max + unavailable"><Calendar aria-label="date" defaultValue={parseDate('2026-11-26')} minValue={parseDate('2026-11-10')} maxValue={parseDate('2026-11-30')} isDateUnavailable={(d) => d.day % 7 === 0} /></Section>
    </Row>
  ),
};
