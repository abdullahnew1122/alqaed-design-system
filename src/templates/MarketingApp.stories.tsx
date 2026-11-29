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
  title: 'Templates/Marketing App',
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

export const PromoterHome: Story = {
  name: 'Marketing · promoter home',
  globals: { brand: 'marketing' },
  render: function R() {
    const t = useT();
    const { locale } = useLocale();
    const ar = locale === 'ar';
    const [s, setS] = useState<'off' | 'on'>('on');
    return (
      <Device nav={<BottomNav app="field" />}>
        <StatusBar /><AppBar type="home" greeting={`${t('role/promoter')} · ${ar ? 'المنصورة' : 'Mansoura'}`} notifications={4} />
        <OfflineBanner state="syncing" pendingCount={2} />
        <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
          <ShiftCard state={s} elapsed={3 * 3600 + 42 * 60 + 18} visits={6} target={10} distanceKm={12.4} onStart={() => setS('on')} onEnd={() => setS('off')} />
          <ShortcutRow>
            <Shortcut icon={<Store />} label={ar ? 'تاجر جديد' : 'New merchant'} />
            <Shortcut icon={<MapPin />} label={ar ? 'تسجيل زيارة' : 'Log visit'} />
            <Shortcut icon={<History />} label={ar ? 'سجل الزيارات' : 'Visit log'} />
            <Shortcut icon={<Gift />} label={ar ? 'تسليم جائزة' : 'Deliver gift'} />
          </ShortcutRow>
          <div className="grid grid-cols-2 gap-3">
            <KPICard label={ar ? 'تاجر T2' : 'T2 merchants'} value={345} delta={4} />
            <KPICard label={ar ? 'تاجر T3' : 'T3 merchants'} value={128} delta={2} />
          </div>
          <section className="flex flex-col gap-3">
            <SectionHeader title={t('nav/visits')} action={<Link size="sm" href="#">{t('action/view-all')}</Link>} />
            <VisitCard sync="synced" /><VisitCard sync="pending" time="11:05" merchant={sx('محل النور')} />
          </section>
        </main>
      </Device>
    );
  },
};

export const MarketingManager: Story = {
  name: 'Manager · home',
  globals: { brand: 'marketing' },
  render: function R() {
    const t = useT();
    const { locale } = useLocale();
    const ar = locale === 'ar';
    return (
      <Device nav={<BottomNav app="manager" active={0} />}>
        <StatusBar /><AppBar type="home" userName={ar ? 'سامح عبد الله' : 'Sameh Abdallah'} greeting={`${t('role/manager')} · ${ar ? 'الدلتا' : 'Delta'}`} notifications={5} />
        <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
          <ScopeSwitcher value={ar ? 'كل مشرفين الدلتا' : 'All Delta supervisors'} />
          <SummaryHero
            title={ar ? sx('طلبات مستنية اعتمادك') : 'Requests waiting for you'}
            chip={t('tab/today')}
            value={12}
            unit={ar ? sx('طلب') : 'requests'}
            progress={0.64}
            note={ar ? sx('3 منهم أقدم من 48 ساعة') : '3 of them are older than 48 hours'}
            actionLabel={ar ? sx('راجع الطلبات دلوقتي') : 'Review requests now'}
            actionIcon={<Inbox />}
          />
          <div className="grid grid-cols-2 gap-3">
            <KPICard label={ar ? 'متصلين دلوقتي' : 'Online now'} value={31} target={40} delta={3} icon={<Users />} />
            <KPICard label={t('kpi/visits-today')} value={214} delta={9} />
            <KPICard label={t('kpi/coded')} value={14} delta={-3} spark={[6, 5, 7, 4, 5, 3, 4]} />
            <KPICard label={ar ? 'طلبات جديدة' : 'New requests'} value={5} delta={0} icon={<Inbox />} />
          </div>
          <section className="flex flex-col gap-2">
            <SectionHeader title={t('nav/team')} />
            <GroupList>
              <TeamMemberRow presence="online" role={t('role/marketing-supervisor')} />
              <TeamMemberRow presence="online" name={sx('خالد حسن')} role={t('role/marketing-supervisor')} kpi={6} />
              <TeamMemberRow presence="offline" name={sx('منى سعيد')} role={t('role/marketing-supervisor')} kpi={2} />
            </GroupList>
          </section>
        </main>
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
        <div className="bg-app-bar-bg"><StatusBar /><AppBar title={t('nav/requests')} onBack={() => {}} /></div>
        <main className="flex flex-col gap-4 p-4">
          <SearchField />
          <Tabs aria-label="status" items={[
            { id: 'p', label: t('status/pending'), badge: 3, content: <div className="flex flex-col gap-3"><CodingRequestCard status="pending" /><CodingRequestCard status="pending" merchant={sx('محل النور')} /><CodingRequestCard status="pending" merchant={sx('مزرعة الحاج سعيد')} /></div> },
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
  globals: { brand: 'marketing' },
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
