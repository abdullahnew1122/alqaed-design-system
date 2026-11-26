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
  title: 'Components/Feedback/Alert',
  component: Alert,
  subcomponents: { Toast, ProgressBar, ProgressCircle, Skeleton, EmptyState, ErrorState, PermissionState, OfflineBanner } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Alerts, toasts, progress, skeletons and system states (Figma `05 · Feedback & States`). Every screen ships an empty, loading, error and offline design.' } } },
  args: { title: 'طلب التكويد قيد المراجعة', description: 'هيوصلك إشعار أول ما المشرف يعتمد الطلب.', color: 'warning' },
  argTypes: { color: { control: 'inline-radio', options: ['info', 'success', 'warning', 'negative'] }, action: { control: false } },
  decorators: [(S) => <div className="max-w-[420px]"><S /></div>],
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Stack className="gap-3">
      <Alert {...args} color="info" title="معلومة" />
      <Alert {...args} color="success" title="تم اعتماد التاجر" />
      <Alert {...args} color="warning" action={<Button size="sm" variant="secondary">عرض الطلب</Button>} />
      <Alert {...args} color="negative" title="ماقدرناش نحفظ" onClose={() => {}} />
    </Stack>
  ),
};

export const Toasts: Story = {
  name: 'Toast',
  render: () => (
    <Stack className="gap-3">
      <Toast type="success" title="تم إضافة 4 نقاط" />
      <Toast type="error" title="ماقدرناش نحفظ، حاول تاني" action={{ label: 'حاول تاني', onPress: () => {} }} />
      <Toast type="info" title="هنرفع البيانات أول ما النت يرجع" onClose={() => {}} />
      <Toast type="loading" title="جاري المزامنة" description="3 زيارات" />
    </Stack>
  ),
};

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

export const ToastQueue: Story = {
  name: 'Toast · live queue',
  render: () => <ToastProvider><ToastDemo /></ToastProvider>,
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Success' }));
    await expect(await within(document.body).findByText(/4/)).toBeInTheDocument();
  },
};

export const Progress: Story = {
  render: () => (
    <Stack>
      <Section title="Linear"><ProgressBar value={60} label="التارجت" showValue /></Section>
      <Section title="Linear · sm"><ProgressBar value={35} size="sm" /></Section>
      <Section title="Segmented (3 wheels)"><ProgressBar value={140} maxValue={200} type="segmented" /></Section>
      <Section title="Circle"><Row><ProgressCircle value={25} /><ProgressCircle value={60} /><ProgressCircle value={100} /><ProgressCircle value={60} size="lg" /><ProgressCircle value={0} isIndeterminate /></Row></Section>
    </Stack>
  ),
};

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
