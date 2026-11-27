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
  title: 'Components/Forms/Text Area',
  component: TextArea,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TextAreaStory: Story = {
  name: 'Text Area',
  render: function R() {
    const t = useT();
    return (
      <Stack className="gap-5">
        <TextArea label={t('field/notes')} placeholder={t('field/placeholder')} description={t('field/helper')} maxLength={200} />
        <TextArea label={t('field/notes')} isInvalid errorMessage={t('field/error')} maxLength={200} />
        <TextArea label={t('field/notes')} isDisabled />
      </Stack>
    );
  },
};
