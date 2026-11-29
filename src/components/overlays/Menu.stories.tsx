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
  title: 'Components/Overlays/Menu',
  component: Menu,
} satisfies Meta<typeof Menu>;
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

export const Menus: Story = {
  name: 'Menu',
  render: function R() {
    const t = useT();
    return (
      <Row className="items-start gap-10">
        <MenuPanel aria-label="actions" selectionMode="single" defaultSelectedKeys={['edit']}>
          <MenuItem id="edit" icon={<Pencil />}>{t('action/edit')}</MenuItem>
          <MenuItem id="coding" icon={<FileCheck2 />}>{t('action/request-coding')}</MenuItem>
          <MenuItem id="share" icon={<Share2 />} isDisabled>{sx('مشاركة')}</MenuItem>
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
