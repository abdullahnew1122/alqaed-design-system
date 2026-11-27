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
  title: 'Components/Feedback/Skeleton',
  component: Skeleton,
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof Skeleton>;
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

export const Skeletons: Story = {
  name: 'Skeleton',
  render: () => (
    <Stack className="gap-6">
      <Skeleton type="card" />
      <div className="rounded-xl bg-surface px-4">{[1, 2, 3].map((i) => <Skeleton key={i} type="list-row" />)}</div>
      <Skeleton type="text" />
      <Row><Skeleton type="avatar" /><Skeleton type="avatar" /></Row>
      <Skeleton type="map" />
    </Stack>
  ),
};
