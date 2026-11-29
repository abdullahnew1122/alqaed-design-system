import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { History, Gift, QrCode, Info, Store, MapPin, FileCheck2 } from 'lucide-react';
import { Shortcut, ShortcutRow, QuickAction } from './Patterns';
import { Section, Stack } from '../../stories/helpers';
import { useLocale, sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/App Patterns/Shortcut',
  component: Shortcut,
  args: { icon: <History />, label: 'سجل النقاط', onPress: fn() },
  parameters: { docs: { description: { component: 'Home shortcut tile (redesign v2): a 56px white icon tile with a label. Four per row. A red dot marks something new. Figma: `Shortcut` and `Quick Action` (section 12 · App Patterns).' } } },
} satisfies Meta<typeof Shortcut>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(args.onPress).toHaveBeenCalled();
  },
};

export const States: Story = {
  render: (args) => (
    <div className="flex gap-4">
      <Shortcut {...args} label="Default" />
      <Shortcut {...args} label="New" badge />
      <Shortcut {...args} label="Disabled" isDisabled />
    </div>
  ),
};

export const Rows: Story = {
  name: 'Rows · loyalty & field',
  render: function R() {
    const ar = useLocale().locale === 'ar';
    return (
      <Stack className="max-w-[358px] gap-8">
        <Section title="Loyalty">
          <ShortcutRow>
            <Shortcut icon={<History />} label={ar ? sx('سجل النقاط') : 'Points log'} />
            <Shortcut icon={<Gift />} label={ar ? 'هداياي' : 'My gifts'} badge />
            <Shortcut icon={<QrCode />} label={ar ? 'كود يدوي' : 'Enter code'} />
            <Shortcut icon={<Info />} label={ar ? 'الدعم' : 'Support'} />
          </ShortcutRow>
        </Section>
        <Section title="Field rep">
          <ShortcutRow>
            <Shortcut icon={<Store />} label={ar ? 'تاجر جديد' : 'New merchant'} />
            <Shortcut icon={<MapPin />} label={ar ? 'تسجيل زيارة' : 'Log visit'} />
            <Shortcut icon={<History />} label={ar ? 'سجل الزيارات' : 'Visit log'} />
            <Shortcut icon={<Gift />} label={ar ? 'تسليم جائزة' : 'Deliver gift'} />
          </ShortcutRow>
        </Section>
      </Stack>
    );
  },
};

export const QuickActions: Story = {
  name: 'Quick action',
  render: function R() {
    const ar = useLocale().locale === 'ar';
    return (
      <div className="grid max-w-[358px] grid-cols-2 gap-3">
        <QuickAction icon={<Store />} label={ar ? 'تاجر جديد' : 'New merchant'} hint={ar ? 'سجّل محل في 4 خطوات' : 'Register a shop in 4 steps'} />
        <QuickAction icon={<FileCheck2 />} label={ar ? 'طلبات التكويد' : 'Coding requests'} hint={ar ? 'تابع حالة طلباتك' : 'Track your requests'} count={3} />
      </div>
    );
  },
};
