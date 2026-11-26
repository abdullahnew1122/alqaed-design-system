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
  title: 'Components/Forms/Specialised Inputs',
  component: PhoneField,
  subcomponents: { PasswordField, SearchField, TextArea, Select, DateField, OTPInput, NumberStepper } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Phone (+20, LTR inside RTL), password with reveal, search, text area with counter, select, date, OTP and number stepper — each mirrors a Figma component set in `02 · Forms & Inputs`.' } } },
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof PhoneField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Phone: Story = {
  render: () => (
    <Stack className="gap-5">
      <PhoneField description="هنبعتلك كود تحقق على الرقم ده" />
      <PhoneField defaultValue="01012345678" />
      <PhoneField defaultValue="0101234" isInvalid errorMessage="الرقم ده مش مسجّل" />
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

export const Password: Story = {
  render: () => (
    <Stack className="gap-5">
      <PasswordField />
      <PasswordField defaultValue="Badi2026" defaultVisible />
      <PasswordField defaultValue="123" isInvalid errorMessage="كلمة السر غلط" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const toggle = c.getAllByRole('button', { name: /show password/i })[0];
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
};

export const Search: Story = {
  render: () => (
    <Stack className="gap-5">
      <SearchField />
      <SearchField defaultValue="محل الأمانة للأعلاف" />
      <SearchField isLoading defaultValue="الأمانة" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const [box] = within(canvasElement).getAllByRole('searchbox');
    await userEvent.type(box, 'بادي');
    await userEvent.keyboard('{Escape}');
    await expect(box).toHaveValue('');
  },
};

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

export const SelectStory: Story = {
  name: 'Select',
  render: function R() {
    const t = useT();
    const govs = ['القاهرة', 'الجيزة', 'الدقهلية', 'الشرقية', 'الغربية', 'المنوفية', 'القليوبية', 'البحيرة'].map((g) => ({ id: g, label: g }));
    return (
      <Stack className="gap-5">
        <Select label={t('field/governorate')} options={govs} description={t('field/helper')} />
        <Select label={t('field/governorate')} options={govs} defaultSelectedKey="الدقهلية" />
        <Select label={t('field/merchant-type')} options={[{ id: 't2', label: 'T2' }, { id: 't3', label: 'T3' }, { id: 'farm', label: t('merchant/farm') }]} isInvalid isRequired errorMessage={t('field/error')} />
        <Select label={t('field/governorate')} options={govs} isDisabled />
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getAllByRole('button')[0];
    await userEvent.click(trigger);
    const option = await within(document.body).findByRole('option', { name: 'الجيزة' });
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('الجيزة');
  },
};

export const Date: Story = {
  render: () => (
    <Stack className="gap-5">
      <DateField />
      <DateField defaultValue={parseDate('2026-11-26')} />
      <DateField isInvalid errorMessage="اختار تاريخ صحيح" />
    </Stack>
  ),
};

export const OTP: Story = {
  render: function R() {
    const [v, setV] = useState('');
    return (
      <Stack className="gap-8">
        <Section title="Empty / focused"><OTPInput value={v} onChange={setV} resendIn={45} onResend={fn()} /></Section>
        <Section title="Filled"><OTPInput defaultValue="482016" /></Section>
        <Section title="Error"><OTPInput defaultValue="482016" isInvalid errorMessage="الكود مش صحيح" /></Section>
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
