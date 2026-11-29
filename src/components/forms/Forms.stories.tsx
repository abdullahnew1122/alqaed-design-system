import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { User, Store } from 'lucide-react';
import { TextField } from './TextField';
import { Section, Stack } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Forms/Text Field',
  component: TextField,
  parameters: { docs: { description: { component: 'Single-line input. Label always above the field (never placeholder-only), helper and error text linked with `aria-describedby`. Figma `Text Field`: Default / Focused / Filled / Error / Disabled × RTL/LTR, leading/trailing icon booleans.' } } },
  args: { label: 'الاسم', placeholder: 'اكتب هنا', description: 'نص مساعد يوضح المطلوب', onChange: fn() },
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { startContent: <User /> },
  play: async ({ canvasElement, args }) => {
    const input = within(canvasElement).getByRole('textbox');
    await userEvent.type(input, sx('أحمد'));
    await expect(input).toHaveValue(sx('أحمد'));
    await expect(args.onChange).toHaveBeenLastCalledWith(sx('أحمد'));
  },
};

export const States: Story = {
  render: function R(args) {
    const t = useT();
    return (
      <Stack className="gap-6">
        <Section title="Default"><TextField {...args} label={t('field/name')} placeholder={t('field/placeholder')} description={t('field/helper')} startContent={<User />} /></Section>
        <Section title="Filled"><TextField {...args} label={t('field/name')} defaultValue={t('sample/person')} startContent={<User />} /></Section>
        <Section title="Error"><TextField {...args} label={t('field/name')} isInvalid errorMessage={t('field/error')} startContent={<User />} /></Section>
        <Section title="Disabled"><TextField {...args} label={t('field/name')} isDisabled startContent={<User />} /></Section>
        <Section title="Read only"><TextField {...args} label={t('field/shop-name')} isReadOnly defaultValue={t('sample/merchant')} startContent={<Store />} /></Section>
        <Section title="Required"><TextField {...args} label={t('field/shop-name')} isRequired /></Section>
      </Stack>
    );
  },
};

export const Sizes: Story = {
  render: (args) => <Stack className="gap-4">{(['sm', 'md', 'lg'] as const).map((s) => <TextField key={s} {...args} size={s} label={`Size ${s}`} />)}</Stack>,
};

export const RequiredValidation: Story = {
  name: 'Validation (required)',
  args: { isRequired: true, validationBehavior: 'aria', errorMessage: 'الحقل ده مطلوب', description: undefined },
  render: (args) => (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
      <TextField {...args} />
    </form>
  ),
};

export const LongContent: Story = {
  args: { label: 'اسم المحل بالكامل كما هو مكتوب على اللافتة', defaultValue: 'محل الأمانة للأعلاف والمستلزمات البيطرية فرع المنصورة الجديدة', description: 'نص مساعد طويل جدًا يشرح للمستخدم إزاي يكتب اسم المحل بالظبط عشان يظهر صح للعملاء.' },
};
