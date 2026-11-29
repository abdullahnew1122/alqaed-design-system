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
  title: 'Components/Forms/Phone Field',
  component: PhoneField,
  parameters: { docs: { description: { component: 'Phone (+20, LTR inside RTL), password with reveal, search, text area with counter, select, date, OTP and number stepper — each mirrors a Figma component set in `02 · Forms & Inputs`.' } } },
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof PhoneField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Phone: Story = {
  render: () => (
    <Stack className="gap-5">
      <PhoneField description={sx('هنبعتلك كود تحقق على الرقم ده')} />
      <PhoneField defaultValue="01012345678" />
      <PhoneField defaultValue="0101234" isInvalid errorMessage={sx('الرقم ده مش مسجّل')} />
      <PhoneField isDisabled />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [first] = within(canvasElement).getAllByRole('textbox');
    await userEvent.type(first, '٠١٠١٢٣٤٥٦٧٨');
    await expect(first).toHaveValue('1012345678');
    await expect(normalizeDigits('+20 101 234 5678')).toBe('1012345678');
    await expect(isValidEgyptMobile('1012345678')).toBe(true);
  },
};
