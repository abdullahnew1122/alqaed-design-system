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
  title: 'Components/Forms/Number Stepper',
  component: NumberStepper,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof NumberStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Stepper: Story = {
  name: 'Number Stepper',
  render: function R() {
    const t = useT();
    return (
      <Stack className="gap-5">
        <NumberStepper label={t('field/quantity')} defaultValue={4} minValue={1} maxValue={50} />
        <NumberStepper label={t('field/quantity')} defaultValue={1} minValue={1} size="lg" />
        <NumberStepper label={t('field/quantity')} defaultValue={3} isDisabled />
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const input = c.getAllByRole('textbox')[0];
    await userEvent.click(c.getAllByRole('button', { name: /increase|زيادة/i })[0]);
    await expect(input).toHaveValue('5');
  },
};
