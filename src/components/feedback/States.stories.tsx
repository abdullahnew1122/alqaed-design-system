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
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Feedback/Empty & Error States',
  component: EmptyState,
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof EmptyState>;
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

export const SystemStates: Story = {
  name: 'Empty / error / permission',
  decorators: [(S) => <div className="max-w-none"><S /></div>],
  render: () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {(['generic', 'requests', 'search', 'rewards'] as const).map((c) => <div key={c} className="rounded-xl bg-surface"><EmptyState context={c} /></div>)}
      {(['network', 'server', 'not-found'] as const).map((c) => <div key={c} className="rounded-xl bg-surface"><ErrorState type={c} onRetry={() => {}} /></div>)}
      {(['camera', 'location', 'notifications'] as const).map((c) => <div key={c} className="rounded-xl bg-surface"><PermissionState permission={c} /></div>)}
    </div>
  ),
};

export const Offline: Story = {
  name: 'Offline banner',
  render: () => (
    <Stack className="gap-3 overflow-hidden">
      <OfflineBanner state="offline" />
      <OfflineBanner state="syncing" pendingCount={3} />
      <OfflineBanner state="failed" onRetry={() => {}} />
    </Stack>
  ),
};
