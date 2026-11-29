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
  title: 'Components/Feedback/Alert',
  component: Alert,
  parameters: { docs: { description: { component: 'Alerts, toasts, progress, skeletons and system states (Figma `05 · Feedback & States`). Every screen ships an empty, loading, error and offline design.' } } },
  args: { title: 'طلب التكويد قيد المراجعة', description: 'هيوصلك إشعار أول ما المشرف يعتمد الطلب.', color: 'warning' },
  argTypes: { color: { control: 'inline-radio', options: ['info', 'success', 'warning', 'negative'] }, action: { control: false } },
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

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

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack className="gap-3">
      <Alert {...args} color="info" title={sx('معلومة')} />
      <Alert {...args} color="success" title={sx('تم اعتماد التاجر')} />
      <Alert {...args} color="warning" action={<Button size="sm" variant="secondary">{sx('عرض الطلب')}</Button>} />
      <Alert {...args} color="negative" title={sx('ماقدرناش نحفظ')} onClose={() => {}} />
    </Stack>
  ),
};
