import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useState } from 'react';
import { Store, History, Gift, QrCode, Info, MapPin, Inbox, Users } from 'lucide-react';
import { useT, useLocale, sx } from '../i18n';
import { StatusBar, AppBar } from '../components/navigation/AppShell';
import { BottomNav } from '../components/navigation/BottomNav';
import { Tabs } from '../components/navigation/Tabs';
import { PointsHero, WheelCard } from '../components/loyalty/Points';
import { TransactionRow, GiftCard, GroupList } from '../components/loyalty/Rewards';
import { Shortcut, ShortcutRow, SummaryHero, ChallengeCard } from '../components/patterns/Patterns';
import { Skeleton } from '../components/feedback/Skeleton';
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
import { OfflineBanner, EmptyState, ErrorState } from '../components/feedback/States';
import { SegmentedControl } from '../components/selection/SegmentedControl';
import { ToastProvider, useToast } from '../components/feedback/Toast';
import { Device } from './Device';

const meta = {
  title: 'Templates/Loyalty App',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'iphone13' },
    docs: { description: { component: 'Full screens composed only from library components. Use the toolbar to flip Brand, Theme, Language and Viewport — every screen follows.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;


function LoyaltyHomeScreen() {
  const t = useT();
  const { locale } = useLocale();
  const { show } = useToast();
  const ar = locale === 'ar';
  const scan = () => show({ type: 'success', title: t('loyalty/points-added') });
  return (
    <Device nav={<BottomNav app="loyalty" onFabPress={scan} />}>
      <StatusBar /><AppBar type="home" userName={ar ? 'محمد السيد' : 'Mohamed El-Sayed'} greeting={t('greeting/morning')} notifications={2} />
      <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
        <PointsHero balance={1370} cyclePoints={170} onScan={scan} />
        <ShortcutRow>
          <Shortcut icon={<History />} label={ar ? sx('سجل النقاط') : 'Points log'} />
          <Shortcut icon={<Gift />} label={ar ? 'هداياي' : 'My gifts'} badge />
          <Shortcut icon={<QrCode />} label={ar ? 'كود يدوي' : 'Enter code'} />
          <Shortcut icon={<Info />} label={ar ? 'الدعم' : 'Support'} />
        </ShortcutRow>
        <section className="flex flex-col gap-3">
          <SectionHeader title={ar ? 'عجلات الدورة دي' : 'This cycle\'s wheels'} action={<Link size="sm" href="#">{ar ? 'العب دلوقتي' : 'Play now'}</Link>} />
          <div className="flex gap-2"><WheelCard index={1} state="played" /><WheelCard index={2} state="ready" /><WheelCard index={3} state="locked" pointsRemaining={30} progress={0.7} /></div>
        </section>
        <ChallengeCard current={6} target={10} />
        <section className="flex flex-col gap-3">
          <SectionHeader title={ar ? 'آخر نشاط' : 'Recent activity'} action={<Link size="sm" href="#">{t('action/view-all')}</Link>} />
          <GroupList aria-label={ar ? 'آخر نشاط' : 'Recent activity'}>
            <TransactionRow type="earn" points={4} date="26/11/2026 · 10:30" />
            <TransactionRow type="gift" points={0} subtitle={ar ? sx('عند المندوب') : 'With the rep'} date="25/11/2026 · 13:05" />
            <TransactionRow type="earn" points={8} subtitle={t('loyalty/product-100')} date="24/11/2026 · 09:12" />
          </GroupList>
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

export const HomeStates: Story = {
  name: 'Loyalty · home states (loading, empty, error, offline)',
  globals: { brand: 'loyalty' },
  render: function R() {
    const { locale } = useLocale();
    const ar = locale === 'ar';
    const frame = (label: string, body: ReactNode) => (
      <div className="flex w-[390px] flex-col gap-2">
        <span className="font-num text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-secondary">{label}</span>
        <div className="flex min-h-[560px] flex-col overflow-hidden rounded-[24px] bg-canvas shadow-card">{body}</div>
      </div>
    );
    return (
      <div className="flex flex-wrap gap-6 p-6">
        {frame('Loading', <><StatusBar /><AppBar type="home" /><div className="flex flex-col gap-5 px-4 pt-2"><Skeleton type="card" className="h-[286px] rounded-[28px]" /><div className="flex justify-between">{[0, 1, 2, 3].map((i) => <Skeleton key={i} type="avatar" className="size-14 rounded-[18px]" />)}</div><Skeleton type="list-row" /><Skeleton type="list-row" /></div></>)}
        {frame('Empty', <><StatusBar /><AppBar type="home" /><div className="flex flex-col gap-5 px-4 pt-2"><PointsHero balance={0} cyclePoints={0} /><GroupList><EmptyState context="rewards" /></GroupList></div></>)}
        {frame('Error', <><StatusBar /><AppBar type="home" /><div className="flex flex-1 items-center px-4"><ErrorState type="network" onRetry={() => {}} /></div></>)}
        {frame('Offline', <><StatusBar /><AppBar type="home" /><OfflineBanner state="offline" /><div className="flex flex-col gap-5 px-4 pt-3"><PointsHero balance={1370} cyclePoints={170} onScan={false} /><div className="flex gap-2"><WheelCard index={1} state="played" /><WheelCard index={2} state="locked" pointsRemaining={0} progress={1} /><WheelCard index={3} state="locked" pointsRemaining={30} progress={0.7} /></div><span className="text-center type-caption-md text-fg-secondary">{ar ? 'المسح متوقف لحد ما النت يرجع' : 'Scanning is paused until you are back online'}</span></div></>)}
      </div>
    );
  },
  parameters: { layout: 'padded' },
};

export const Login: Story = {
  name: 'Login',
  globals: { brand: 'loyalty' },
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
