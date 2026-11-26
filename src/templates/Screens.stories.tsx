import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useState } from 'react';
import { Store } from 'lucide-react';
import { useT } from '../i18n';
import { StatusBar, AppBar } from '../components/navigation/AppShell';
import { BottomNav } from '../components/navigation/BottomNav';
import { Tabs } from '../components/navigation/Tabs';
import { PointsHero, WheelCard } from '../components/loyalty/Points';
import { TransactionRow, GiftCard } from '../components/loyalty/Rewards';
import { SectionHeader } from '../components/data-display/Card';
import { Link } from '../components/actions/Link';
import { Button } from '../components/actions/Button';
import { ShiftCard, OnlineToggle } from '../components/field-ops/Shift';
import { MerchantCard } from '../components/field-ops/Merchant';
import { CodingRequestCard, VisitCard } from '../components/field-ops/Visits';
import { KPICard, TeamMemberRow, QueueHeader, ScopeSwitcher } from '../components/dashboards/Dashboards';
import { PhoneField } from '../components/forms/PhoneField';
import { PasswordField } from '../components/forms/PasswordField';
import { SearchField } from '../components/forms/SearchField';
import { OfflineBanner, EmptyState } from '../components/feedback/States';
import { SegmentedControl } from '../components/selection/SegmentedControl';
import { ToastProvider, useToast } from '../components/feedback/Toast';

const meta = {
  title: 'Templates/Screens',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'iphone13' },
    docs: { description: { component: 'Full screens composed only from library components. Use the toolbar to flip Brand, Theme, Language and Viewport — every screen follows.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Device({ children, nav }: { children: ReactNode; nav?: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-canvas shadow-modal sm:my-6 sm:min-h-[844px] sm:overflow-hidden sm:rounded-[40px] sm:border-8 sm:border-neutral-900">
      <div className="flex flex-1 flex-col">{children}</div>
      {nav && <div className="sticky bottom-0">{nav}</div>}
    </div>
  );
}

function LoyaltyHomeScreen() {
  const t = useT();
  const { show } = useToast();
  return (
    <Device nav={<BottomNav app="loyalty" onFabPress={() => show({ type: 'success', title: t('loyalty/points-added') })} />}>
      <div className="bg-app-bar-bg"><StatusBar /><AppBar type="home" notifications={2} /></div>
      <main className="flex flex-col gap-6 p-4">
        <PointsHero balance={1370} cyclePoints={170} />
        <section className="flex flex-col gap-3">
          <SectionHeader title={t('loyalty/wheel')} action={<Link size="sm" href="#">{t('action/view-all')}</Link>} />
          <div className="flex justify-between gap-2"><WheelCard index={1} state="played" /><WheelCard index={2} state="ready" /><WheelCard index={3} state="locked" pointsRemaining={30} /></div>
        </section>
        <section className="flex flex-col gap-3">
          <SectionHeader title={t('nav/rewards')} />
          <GiftCard status="available" />
        </section>
        <section className="flex flex-col gap-2">
          <SectionHeader title={t('nav/history')} action={<Link size="sm" href="#">{t('action/view-all')}</Link>} />
          <TransactionRow type="earn" points={4} date="26/11" />
          <TransactionRow type="earn" points={8} subtitle={t('loyalty/product-100')} date="25/11" />
          <TransactionRow type="redeem" points={200} date="24/11" />
        </section>
      </main>
    </Device>
  );
}

export const LoyaltyHome: Story = {
  name: 'Loyalty · client home',
  globals: { brand: 'loyalty' },
  render: () => <ToastProvider><LoyaltyHomeScreen /></ToastProvider>,
};

export const PromoterHome: Story = {
  name: 'Marketing · promoter home',
  globals: { brand: 'marketing' },
  render: function R() {
    const t = useT();
    const [s, setS] = useState<'off' | 'on'>('on');
    return (
      <Device nav={<BottomNav app="field" />}>
        <div className="bg-app-bar-bg"><StatusBar tone="light" /><AppBar type="home" notifications={4} greeting={t('greeting/morning')} /></div>
        <OfflineBanner state="syncing" pendingCount={2} />
        <main className="flex flex-col gap-6 p-4">
          <div className="flex items-center justify-between"><span className="type-title-md">{t('role/promoter')}</span><OnlineToggle state={s === 'on' ? 'online' : 'offline'} onChange={(v) => setS(v ? 'on' : 'off')} /></div>
          <ShiftCard state={s} elapsed={4 * 3600 + 25 * 60} visits={7} target={12} distanceKm={18.4} onStart={() => setS('on')} onEnd={() => setS('off')} />
          <section className="flex flex-col gap-3">
            <SectionHeader title={t('nav/visits')} action={<Link size="sm" href="#">{t('action/view-all')}</Link>} />
            <VisitCard sync="synced" /><VisitCard sync="pending" time="11:05" merchant="محل النور" />
          </section>
          <section className="flex flex-col gap-3">
            <SectionHeader title={t('nav/merchants')} />
            <MerchantCard status="registered" distanceKm={0.4} /><MerchantCard status="pending" distanceKm={1.6} name="محل النور للأعلاف" />
          </section>
        </main>
      </Device>
    );
  },
};

export const SalesManager: Story = {
  name: 'Sales · manager dashboard',
  globals: { brand: 'sales' },
  render: function R() {
    const t = useT();
    return (
      <Device nav={<BottomNav app="manager" active={0} />}>
        <div className="bg-app-bar-bg"><StatusBar tone="light" /><AppBar type="home" notifications={5} /></div>
        <main className="flex flex-col gap-5 p-4">
          <ScopeSwitcher value={t('role/sales-supervisor')} />
          <SegmentedControl aria-label="period" items={[{ id: 'd', label: t('tab/today') }, { id: 'w', label: t('tab/week') }, { id: 'm', label: t('tab/month') }]} />
          <div className="grid grid-cols-2 gap-3">
            <KPICard label={t('kpi/visits-today')} value={86} delta={9} />
            <KPICard label={t('kpi/coded')} value={14} delta={-3} spark={[6, 5, 7, 4, 5, 3, 4]} />
          </div>
          <QueueHeader count={5} />
          <CodingRequestCard status="pending" requestedBy={t('role/sales-rep')} />
          <section className="flex flex-col gap-2">
            <SectionHeader title={t('nav/team')} />
            <div className="rounded-xl bg-surface p-2">
              <TeamMemberRow presence="online" role={t('role/sales-rep')} />
              <TeamMemberRow presence="online" name="خالد حسن" role={t('role/sales-rep')} kpi={6} />
              <TeamMemberRow presence="offline" name="منى سعيد" role={t('role/sales-rep')} kpi={2} />
            </div>
          </section>
        </main>
      </Device>
    );
  },
};

export const Login: Story = {
  name: 'Login',
  render: function R() {
    const t = useT();
    return (
      <Device>
        <div className="relative flex h-72 flex-col items-center justify-center gap-4 rounded-b-[40px] bg-gradient-brand">
          <StatusBar className="absolute inset-x-0 top-0" />
          <img src="./logo.svg" alt={t('app/name')} className="h-28 w-auto drop-shadow-lg" />
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-1 flex-col gap-5 p-6">
          <div><h1 className="type-display-md">{t('action/login')}</h1><p className="type-body-md text-fg-secondary">{t('app/name')}</p></div>
          <PhoneField isRequired />
          <PasswordField isRequired />
          <div className="flex-1" />
          <Button type="submit" size="lg" fullWidth>{t('action/login')}</Button>
        </form>
      </Device>
    );
  },
};

export const Approvals: Story = {
  name: 'Manager · coding approvals',
  globals: { brand: 'marketing' },
  render: function R() {
    const t = useT();
    return (
      <Device nav={<BottomNav app="manager" active={2} />}>
        <div className="bg-app-bar-bg"><StatusBar tone="light" /><AppBar title={t('nav/requests')} onBack={() => {}} /></div>
        <main className="flex flex-col gap-4 p-4">
          <SearchField />
          <Tabs aria-label="status" items={[
            { id: 'p', label: t('status/pending'), badge: 3, content: <div className="flex flex-col gap-3"><CodingRequestCard status="pending" /><CodingRequestCard status="pending" merchant="محل النور" /><CodingRequestCard status="pending" merchant="مزرعة الحاج سعيد" /></div> },
            { id: 'a', label: t('status/approved'), content: <div className="flex flex-col gap-3"><CodingRequestCard status="approved" /></div> },
            { id: 'r', label: t('status/rejected'), content: <div className="rounded-xl bg-surface"><EmptyState context="requests" /></div> },
          ]} />
        </main>
      </Device>
    );
  },
};

export const EmptyMerchants: Story = {
  name: 'Empty · merchants list',
  render: function R() {
    const t = useT();
    return (
      <Device nav={<BottomNav app="field" active={2} />}>
        <div className="bg-app-bar-bg"><StatusBar /><AppBar title={t('nav/merchants')} /></div>
        <main className="flex flex-1 flex-col items-center justify-center p-4">
          <EmptyState context="search" action={<Button startContent={<Store className="size-5" />}>{t('action/new-visit')}</Button>} />
        </main>
      </Device>
    );
  },
};
