import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChallengeCard } from './Patterns';
import { Stack } from '../../stories/helpers';

const meta = {
  title: 'Al-Qaed/App Patterns/Challenge Card',
  component: ChallengeCard,
  decorators: [(S) => <div className="max-w-[358px]"><S /></div>],
  args: { current: 6, target: 10 },
  parameters: { docs: { description: { component: 'Weekly challenge on the loyalty home: goal text, segmented progress and a reward icon tile.' } } },
} satisfies Meta<typeof ChallengeCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <Stack className="gap-4">
      <ChallengeCard current={0} target={10} />
      <ChallengeCard current={6} target={10} />
      <ChallengeCard current={10} target={10} />
    </Stack>
  ),
};
