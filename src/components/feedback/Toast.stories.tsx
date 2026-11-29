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
  title: 'Components/Feedback/Toast',
  component: Toast,
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof Toast>;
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

export const Toasts: Story = {
  name: 'Toast',
  render: () => (
    <Stack className="gap-3">
      <Toast type="success" title={sx('تم إضافة 4 نقاط')} />
      <Toast type="error" title={sx('ماقدرناش نحفظ، حاول تاني')} action={{ label: sx('حاول تاني'), onPress: () => {} }} />
      <Toast type="info" title={sx('هنرفع البيانات أول ما النت يرجع')} onClose={() => {}} />
      <Toast type="loading" title={sx('جاري المزامنة')} description={sx('3 زيارات')} />
    </Stack>
  ),
};

export const ToastQueue: Story = {
  name: 'Toast · live queue',
  render: () => <ToastProvider><ToastDemo /></ToastProvider>,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Success' }));
    await expect(await within(document.body).findByText(/4/)).toBeInTheDocument();
  },
};
