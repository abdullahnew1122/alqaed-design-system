import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Inbox, Users } from 'lucide-react';
import { SummaryHero } from './Patterns';
import { Stack } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/App Patterns/Summary Hero',
  component: SummaryHero,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
  args: {
    title: 'طلبات مستنية اعتمادك', chip: 'النهارده', value: 12, unit: 'طلب', progress: 0.64,
    note: '3 منهم أقدم من 48 ساعة', actionLabel: 'راجع الطلبات دلوقتي', actionIcon: <Inbox />, onAction: fn(),
  },
  parameters: { docs: { description: { component: 'Role home hero for supervisors, managers and the GM: one headline metric, progress toward the target, a short note and the most important next action inside the card. Figma: `Summary Hero`.' } } },
} satisfies Meta<typeof SummaryHero>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(args.onAction).toHaveBeenCalled();
  },
};

export const Variants: Story = {
  render: (args) => (
    <Stack className="gap-6">
      <SummaryHero {...args} />
      <SummaryHero title={sx('فريقك متصل')} chip={sx('دلوقتي')} value="31/40" unit={sx('مندوب')} progress={31 / 40} note={sx('9 مناديب لسه مابدأوش الشغل')} actionLabel={sx('شوف الفريق على الخريطة')} actionIcon={<Users />} />
      <SummaryHero title={sx('طلبات مستنية اعتمادك')} chip={sx('النهارده')} value={0} unit={sx('طلب')} progress={1} note={sx('خلصت كل الطلبات. شغل حلو!')} />
    </Stack>
  ),
};
