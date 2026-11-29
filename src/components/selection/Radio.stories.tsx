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
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Selection/Radio',
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const RadioList: StoryObj<typeof RadioGroup> = {
  name: 'Radio group',
  render: function R() {
    const t = useT();
    return (
      <Row className="items-start gap-12">
        <RadioGroup label={t('field/merchant-type')} defaultValue="t2">
          <Radio value="t2">T2</Radio>
          <Radio value="t3">T3</Radio>
          <Radio value="farm">{t('merchant/farm')}</Radio>
          <Radio value="x" isDisabled>Disabled</Radio>
        </RadioGroup>
        <RadioGroup label="Invalid" isInvalid errorMessage={t('field/error')}>
          <Radio value="a">{t('sample/option')} 1</Radio>
          <Radio value="b">{t('sample/option')} 2</Radio>
        </RadioGroup>
        <RadioGroup label="Horizontal" orientation="horizontal" defaultValue="w">
          <Radio value="d">{t('tab/today')}</Radio>
          <Radio value="w">{t('tab/week')}</Radio>
          <Radio value="m">{t('tab/month')}</Radio>
        </RadioGroup>
      </Row>
    );
  },
  play: async ({ canvasElement }) => {
    const radios = within(canvasElement).getAllByRole('radio');
    await userEvent.click(radios[1]);
    await expect(radios[1]).toBeChecked();
  },
};

export const RadioCards: StoryObj<typeof RadioGroup> = {
  name: 'Radio cards',
  render: function R() {
    const t = useT();
    return (
      <RadioGroup label={t('field/merchant-type')} orientation="horizontal" defaultValue="t3" className="max-w-[420px]">
        <RadioCard value="t2" icon={<Store />} description={sx('تاجر جملة')}>T2</RadioCard>
        <RadioCard value="t3" icon={<Warehouse />} description={sx('تاجر تجزئة')}>T3</RadioCard>
        <RadioCard value="farm" icon={<Tractor />} description={sx('مزرعة مباشرة')}>{t('merchant/farm')}</RadioCard>
      </RadioGroup>
    );
  },
};
