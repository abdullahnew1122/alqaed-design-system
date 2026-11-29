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
  title: 'Components/Forms/Date Field',
  component: DateField,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof DateField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Date: Story = {
  render: () => (
    <Stack className="gap-5">
      <DateField />
      <DateField defaultValue={parseDate('2026-11-26')} />
      <DateField isInvalid errorMessage={sx('اختار تاريخ صحيح')} />
    </Stack>
  ),
};
