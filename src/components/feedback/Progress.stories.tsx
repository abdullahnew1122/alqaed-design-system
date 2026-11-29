import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Alert } from './Alert';
import { Toast, ToastProvider, useToast } from './Toast';
import { ProgressBar, ProgressCircle } from './Progress';
import { Skeleton } from './Skeleton';
import { EmptyState, ErrorState, PermissionState, OfflineBanner } from './States';
import { Button } from '../actions/Button';
import { Section, Stack, Row } from '../../stories/helpers';
import { useT, sx } from '../../i18n';

const meta = {
  title: 'Components/Feedback/Progress',
  component: ProgressBar,
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj;

function ToastDemo() {
  const { show } = useToast();
  const t = useT();
  return (
    <Row>
      <Button onPress={() => show({ type: 'success', title: t('loyalty/points-added') })}>Success</Button>
      <Button variant="secondary" onPress={() => show({ type: 'error', title: t('toast/error') })}>Error</Button>
    </Row>
  );
}

export const Progress: Story = {
  render: () => (
    <Stack>
      <Section title="Linear"><ProgressBar value={60} label={sx('التارجت')} showValue /></Section>
      <Section title="Linear · sm"><ProgressBar value={35} size="sm" /></Section>
      <Section title="Segmented (3 wheels)"><ProgressBar value={140} maxValue={200} type="segmented" /></Section>
      <Section title="Circle"><Row><ProgressCircle value={25} /><ProgressCircle value={60} /><ProgressCircle value={100} /><ProgressCircle value={60} size="lg" /><ProgressCircle value={0} isIndeterminate /></Row></Section>
    </Stack>
  ),
};
