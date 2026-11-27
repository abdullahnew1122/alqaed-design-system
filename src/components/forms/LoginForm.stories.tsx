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
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Forms/Composition · Login',
  component: PhoneField,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof PhoneField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoginForm: Story = {
  name: 'Composition · login form',
  render: function R() {
    const t = useT();
    return (
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5 rounded-xl bg-surface p-6">
        <h2 className="type-display-md">{t('action/login')}</h2>
        <PhoneField isRequired />
        <PasswordField isRequired />
        <Button type="submit" fullWidth>{t('action/login')}</Button>
      </form>
    );
  },
};
