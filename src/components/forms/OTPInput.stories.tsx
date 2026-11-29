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
  title: 'Components/Forms/OTP Input',
  component: OTPInput,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof OTPInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OTP: Story = {
  render: function R() {
    const [v, setV] = useState('');
    return (
      <Stack className="gap-8">
        <Section title="Empty / focused"><OTPInput value={v} onChange={setV} resendIn={45} onResend={fn()} /></Section>
        <Section title="Filled"><OTPInput defaultValue="482016" /></Section>
        <Section title="Error"><OTPInput defaultValue="482016" isInvalid errorMessage={sx('الكود مش صحيح')} /></Section>
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const boxes = within(canvasElement).getAllByRole('textbox');
    await userEvent.click(boxes[0]);
    await userEvent.paste('123456');
    await expect(boxes[5]).toHaveValue('6');
  },
};
