import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { useState } from 'react';
import { MerchantCard, MerchantHeader } from './Merchant';
import { ShiftCard, OnlineToggle } from './Shift';
import { VisitCard, CodingRequestCard, ApprovalBar, PhotoTile, LocationField, Timeline } from './Visits';
import { Stepper } from '../navigation/Stepper';
import { TextField } from '../forms/TextField';
import { Button } from '../actions/Button';
import { RadioGroup, RadioCard } from '../selection/Radio';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { useT } from '../../i18n';
import { Store, Warehouse, Tractor } from 'lucide-react';

const meta = {
  title: 'Al-Qaed/Field Ops/Merchant Card',
  component: MerchantCard,
  subcomponents: { MerchantHeader, ShiftCard, OnlineToggle, VisitCard, CodingRequestCard, ApprovalBar, PhotoTile, LocationField } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Marketing & sales field components (Figma `09 · Field Ops`). Switch Brand to Sales in the toolbar to see the green app.' } } },
  args: { status: 'coded', type: 't2', distanceKm: 1.2 },
  argTypes: { status: { control: 'inline-radio', options: ['registered', 'pending', 'coded'] }, type: { control: 'inline-radio', options: ['t2', 't3', 'farm'] } },
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof MerchantCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Statuses: Story = {
  render: () => (
    <Stack className="gap-3">
      <MerchantCard status="registered" type="t3" distanceKm={0.4} />
      <MerchantCard status="pending" type="t2" distanceKm={2.1} name="محل النور للأعلاف" />
      <MerchantCard status="coded" type="farm" distanceKm={7.8} name="مزرعة الحاج سعيد للدواجن والماشية" address="طلخا، الدقهلية" />
    </Stack>
  ),
};

export const Header: Story = {
  name: 'Merchant header',
  render: () => <Stack className="gap-4"><MerchantHeader status="registered" /><MerchantHeader status="coded" type="farm" name="مزرعة الحاج سعيد" /></Stack>,
};

export const Shift: Story = {
  name: 'Shift card & online toggle',
  render: function R() {
    const [s, setS] = useState<'off' | 'on'>('off');
    return (
      <Stack className="gap-4">
        <ShiftCard state={s} elapsed={s === 'on' ? 4 * 3600 + 12 * 60 : 0} visits={s === 'on' ? 7 : 0} distanceKm={s === 'on' ? 18.4 : 0} onStart={() => setS('on')} onEnd={() => setS('off')} />
        <ShiftCard state="paused" elapsed={2 * 3600} visits={4} distanceKm={9.2} />
        <Row><OnlineToggle state="online" /><OnlineToggle state="offline" /><OnlineToggle state="syncing" /></Row>
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const start = within(canvasElement).getAllByRole('button')[0];
    await userEvent.click(start);
    await expect(within(canvasElement).getAllByRole('button')[0]).toHaveTextContent(/إنهاء|End/);
  },
};

export const Visits: Story = {
  name: 'Visit cards (sync)',
  render: () => <Stack className="gap-3"><VisitCard sync="synced" /><VisitCard sync="pending" time="11:05" /><VisitCard sync="failed" time="11:40" onRetry={fn()} /></Stack>,
};

export const CodingRequests: Story = {
  name: 'Coding requests',
  render: () => <Stack className="gap-3"><CodingRequestCard status="pending" onApprove={fn()} onReject={fn()} /><CodingRequestCard status="approved" /><CodingRequestCard status="rejected" /></Stack>,
};

export const Approval: Story = {
  name: 'Approval bar',
  render: () => <Stack className="gap-4"><ApprovalBar onApprove={fn()} onReject={fn()} /><ApprovalBar isSubmitting /></Stack>,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getAllByRole('button', { name: /رفض|Reject/ })[0]);
    const confirm = c.getAllByRole('button', { name: /رفض|Reject/ })[0];
    await expect(confirm).toBeDisabled(); // reason required
    await userEvent.type(c.getByRole('textbox'), 'المحل مقفول');
    await expect(confirm).toBeEnabled();
  },
};

export const Photos: Story = {
  name: 'Photo tiles',
  render: () => <Row><PhotoTile state="empty" /><PhotoTile state="uploading" progress={64} /><PhotoTile state="uploaded" /><PhotoTile state="failed" /></Row>,
};

export const Location: Story = {
  name: 'Location field',
  render: () => <Stack className="gap-4"><LocationField state="locating" /><LocationField state="located" /><LocationField state="denied" /></Stack>,
};

export const MerchantTimeline: Story = {
  name: 'Timeline',
  render: () => (
    <div className="rounded-xl bg-surface p-6">
      <Timeline items={[
        { state: 'done', title: 'تم التسجيل', time: '20/11 · 09:10' },
        { state: 'done', title: 'زيارة أولى', time: '22/11 · 12:30' },
        { state: 'current', title: 'طلب تكويد قيد المراجعة', time: '26/11 · 10:30' },
        { state: 'upcoming', title: 'اعتماد / رفض' },
      ]} />
    </div>
  ),
};

export const RegisterFlow: Story = {
  name: 'Composition · register merchant',
  render: function R() {
    const t = useT();
    const [step, setStep] = useState(0);
    const steps = [t('step/merchant'), t('step/location'), t('step/photos'), t('step/review')];
    return (
      <div className="flex flex-col gap-6 rounded-xl bg-surface p-5">
        <Stepper steps={steps} current={step} />
        {step === 0 && (
          <div className="flex flex-col gap-4">
            <TextField label={t('field/shop-name')} placeholder={t('field/placeholder')} isRequired />
            <RadioGroup label={t('field/merchant-type')} orientation="horizontal" defaultValue="t2">
              <RadioCard value="t2" icon={<Store />}>T2</RadioCard><RadioCard value="t3" icon={<Warehouse />}>T3</RadioCard><RadioCard value="farm" icon={<Tractor />}>{t('merchant/farm')}</RadioCard>
            </RadioGroup>
          </div>
        )}
        {step === 1 && <LocationField state="located" />}
        {step === 2 && <Row><PhotoTile state="uploaded" /><PhotoTile state="uploading" /><PhotoTile state="empty" /></Row>}
        {step === 3 && <MerchantCard status="registered" />}
        <div className="flex gap-3">
          {step > 0 && <Button variant="secondary" className="flex-1" onPress={() => setStep((s) => s - 1)}>{t('action/back')}</Button>}
          <Button className="flex-[2]" onPress={() => setStep((s) => Math.min(3, s + 1))}>{step === 3 ? t('action/save') : t('action/next')}</Button>
        </div>
      </div>
    );
  },
};
