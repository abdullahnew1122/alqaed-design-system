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
  title: 'Components/Forms/Search Field',
  component: SearchField,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = {
  render: () => (
    <Stack className="gap-5">
      <SearchField />
      <SearchField defaultValue={sx('محل الأمانة للأعلاف')} />
      <SearchField isLoading defaultValue={sx('الأمانة')} />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [box] = within(canvasElement).getAllByRole('searchbox');
    await userEvent.type(box, sx('بادي'));
    await userEvent.keyboard('{Escape}');
    await expect(box).toHaveValue('');
  },
};
