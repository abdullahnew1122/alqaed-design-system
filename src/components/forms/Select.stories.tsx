import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { useState } from 'react';
import { parseDate } from '@internationalized/date';
import { PhoneField, normalizeDigits, isValidEgyptMobile } from './PhoneField';
import { PasswordField } from './PasswordField';
import { SearchField } from './SearchField';
import { TextArea } from './TextArea';
import { Select } from './Select';
import { DateField } from './DateField';
import { OTPInput } from './OTPInput';
import { NumberStepper } from './NumberStepper';
import { Button } from '../actions/Button';
import { Section, Stack } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Forms/Select',
  component: Select,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj;

export const SelectStory: Story = {
  name: 'Select',
  render: function R() {
    const t = useT();
    const govs = [sx('القاهرة'), sx('الجيزة'), sx('الدقهلية'), sx('الشرقية'), sx('الغربية'), sx('المنوفية'), sx('القليوبية'), sx('البحيرة')].map((g) => ({ id: g, label: g }));
    return (
      <Stack className="gap-5">
        <Select label={t('field/governorate')} options={govs} description={t('field/helper')} />
        <Select label={t('field/governorate')} options={govs} defaultSelectedKey={sx('الدقهلية')} />
        <Select label={t('field/merchant-type')} options={[{ id: 't2', label: 'T2' }, { id: 't3', label: 'T3' }, { id: 'farm', label: t('merchant/farm') }]} isInvalid isRequired errorMessage={t('field/error')} />
        <Select label={t('field/governorate')} options={govs} isDisabled />
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getAllByRole('button')[0];
    await userEvent.click(trigger);
    const option = await within(document.body).findByRole('option', { name: sx('الجيزة') });
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent(sx('الجيزة'));
  },
};
