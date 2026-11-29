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
  title: 'Components/Forms/Password Field',
  component: PasswordField,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Password: Story = {
  render: () => (
    <Stack className="gap-5">
      <PasswordField />
      <PasswordField defaultValue="Badi2026" defaultVisible />
      <PasswordField defaultValue="123" isInvalid errorMessage={sx('كلمة السر غلط')} />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const toggle = c.getAllByRole('button', { name: /show password/i })[0];
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
};
