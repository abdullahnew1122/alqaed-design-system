import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Store, Tractor, Warehouse, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import { Checkbox, CheckboxGroup } from './Checkbox';
import { RadioGroup, Radio, RadioCard } from './Radio';
import { Switch } from './Switch';
import { Slider } from './Slider';
import { SegmentedControl } from './SegmentedControl';
import { ChipGroup } from './Chip';
import { Section, Stack, Row } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Selection/Chip',
  component: ChipGroup,
} satisfies Meta<typeof ChipGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Chips: StoryObj<typeof ChipGroup> = {
  name: 'Chip',
  render: function R() {
    const t = useT();
    const [items, setItems] = useState([{ id: 'reg', label: t('status/registered') }, { id: 'pen', label: t('status/pending') }, { id: 'cod', label: t('status/coded') }, { id: 't2', label: 'T2' }]);
    return (
      <Stack>
        <Section title="Selectable"><ChipGroup aria-label="filters" items={[{ id: 'reg', label: t('status/registered') }, { id: 'pen', label: t('status/pending') }, { id: 'cod', label: t('status/coded') }]} defaultSelectedKeys={['pen']} /></Section>
        <Section title="Closable"><ChipGroup aria-label="active filters" selectionMode="none" isClosable items={items} onRemove={(keys) => setItems((it) => it.filter((i) => !keys.has(i.id)))} /></Section>
      </Stack>
    );
  },
};
