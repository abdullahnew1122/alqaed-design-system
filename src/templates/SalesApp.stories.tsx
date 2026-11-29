import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Store, MapPin, Users, Gift, Inbox, ChevronLeft, TrendingUp } from 'lucide-react';
import { useT, useLocale, sx } from '../i18n';
import { StatusBar, AppBar } from '../components/navigation/AppShell';
import { BottomNav } from '../components/navigation/BottomNav';
import { Tabs } from '../components/navigation/Tabs';
import { SectionHeader } from '../components/data-display/Card';
import { Link } from '../components/actions/Link';
import { ShiftCard } from '../components/field-ops/Shift';
import { MerchantCard } from '../components/field-ops/Merchant';
import { CodingRequestCard, VisitCard } from '../components/field-ops/Visits';
import { KPICard, TeamMemberRow, LeaderboardRow, ScopeSwitcher, FilterBar } from '../components/dashboards/Dashboards';
import { SearchField } from '../components/forms/SearchField';
import { EmptyState } from '../components/feedback/States';
import { SegmentedControl } from '../components/selection/SegmentedControl';
import { GroupList } from '../components/loyalty/Rewards';
import { Shortcut, ShortcutRow, SummaryHero } from '../components/patterns/Patterns';
import { Device } from './Device';

const meta = {
  title: 'Templates/Sales App',
  parameters: {
    layout: 'fullscreen',
    viewport: { defaultViewport: 'iphone13' },
    docs: { description: { component: 'Sales app (green theme, Figma page "📱 Sales App"). Every screen is pinned to the Sales brand; Theme, Language and Viewport toggles still apply.' } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const sales = { brand: 'sales' } as const;

export const RepHome: Story = {
  name: 'Sales rep · home (online)',
  globals: sales,
  render: function R() {
    const t = useT();
    const ar = useLocale().locale === 'ar';
    const [s, setS] = useState<'off' | 'on'>('on');
    return (
      <Device nav={<BottomNav app="field" />}>
        <StatusBar /><AppBar type="home" userName={ar ? sx('كريم علي') : 'Karim Ali'} greeting={`${t('role/sales-rep')} · ${ar ? 'المنصورة' : 'Mansoura'}`} notifications={3} />
        <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
          <ShiftCard state={s} elapsed={3 * 3600 + 42 * 60 + 18} visits={6} target={10} distanceKm={12.4} onStart={() => setS('on')} onEnd={() => setS('off')} />
          <ShortcutRow>
            <Shortcut icon={<Store />} label={ar ? 'تاجر جديد' : 'New merchant'} />
            <Shortcut icon={<MapPin />} label={ar ? 'تسجيل زيارة' : 'Log visit'} />
            <Shortcut icon={<Users />} label={ar ? 'فريق التسويق' : 'Marketing team'} />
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

export const RepHomeOff: Story = {
  name: 'Sales rep · home (shift not started)',
  globals: sales,
  render: function R() {
    const t = useT();
    const ar = useLocale().locale === 'ar';
    return (
      <Device nav={<BottomNav app="field" />}>
        <StatusBar /><AppBar type="home" userName={ar ? sx('كريم علي') : 'Karim Ali'} greeting={t('greeting/morning')} />
        <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
          <ShiftCard state="off" visits={0} target={10} />
          <ShortcutRow>
            <Shortcut icon={<Store />} label={ar ? 'تاجر جديد' : 'New merchant'} isDisabled />
            <Shortcut icon={<MapPin />} label={ar ? 'تسجيل زيارة' : 'Log visit'} isDisabled />
            <Shortcut icon={<Users />} label={ar ? 'فريق التسويق' : 'Marketing team'} />
            <Shortcut icon={<Gift />} label={ar ? 'تسليم جائزة' : 'Deliver gift'} isDisabled />
          </ShortcutRow>
          <p className="rounded-[20px] bg-accent-pale p-4 text-center type-body-sm text-fg-link">{ar ? 'ابدأ الشغل عشان تقدر تسجل زيارات وتجار' : 'Start your shift to log visits and merchants'}</p>
        </main>
      </Device>
    );
  },
};

export const ManagerHome: Story = {
  name: 'Sales manager · home',
  globals: sales,
  render: function R() {
    const t = useT();
    const ar = useLocale().locale === 'ar';
    return (
      <Device nav={<BottomNav app="manager" active={0} />}>
        <StatusBar /><AppBar type="home" userName={ar ? 'سامح عبد الله' : 'Sameh Abdallah'} greeting={`${ar ? 'مدير مبيعات' : 'Sales manager'} · ${ar ? 'الدلتا' : 'Delta'}`} notifications={5} />
        <main className="flex flex-col gap-5 px-4 pb-6 pt-2">
          <ScopeSwitcher value={ar ? 'كل مشرفين مبيعات الدلتا' : 'All Delta sales supervisors'} />
          <SummaryHero
            title={ar ? sx('طلبات مستنية اعتمادك') : 'Requests waiting for you'}
            chip={t('tab/today')} value={7} unit={ar ? sx('طلب') : 'requests'} progress={0.62}
            note={ar ? '2 منهم أقدم من 48 ساعة' : '2 of them are older than 48 hours'}
            actionLabel={ar ? sx('راجع الطلبات دلوقتي') : 'Review requests now'} actionIcon={<Inbox />}
          />
          <button type="button" className="flex cursor-pointer items-center gap-3 rounded-[24px] bg-accent-pale p-5 text-start outline-none focus-visible:focus-ring">
            <span className="flex flex-1 flex-col gap-1">
              <span className="type-title-md font-bold text-fg-primary">{ar ? 'أثر التسويق على المبيعات' : 'Marketing impact on sales'}</span>
              <span className="type-body-sm text-fg-secondary">{ar ? 'قمع التحويل من زيارة التسويق لحد أول مسح كود عند التاجر' : 'Conversion funnel from marketing visit to the merchant\'s first scan'}</span>
            </span>
            <ChevronLeft className="size-5 shrink-0 text-icon-accent ltr:rotate-180" />
          </button>
          <div className="grid grid-cols-2 gap-3">
            <KPICard label={ar ? 'متصلين دلوقتي' : 'Online now'} value={31} target={40} delta={3} icon={<Users />} />
            <KPICard label={t('kpi/visits-today')} value={214} delta={9} icon={<MapPin />} />
            <KPICard label={t('kpi/coded')} value={58} delta={2} icon={<TrendingUp />} />
            <KPICard label={ar ? 'طلبات جديدة' : 'New requests'} value={5} delta={0} icon={<Inbox />} />
          </div>
        </main>
      </Device>
    );
  },
};

export const Approvals: Story = {
  name: 'Sales supervisor · coding approvals',
  globals: sales,
  render: function R() {
    const t = useT();
    return (
      <Device nav={<BottomNav app="manager" active={2} />}>
        <StatusBar /><AppBar title={t('nav/requests')} onBack={() => {}} />
        <main className="flex flex-col gap-4 px-4 pb-6">
          <SearchField />
          <Tabs aria-label="status" items={[
            { id: 'p', label: t('status/pending'), badge: 3, content: <div className="flex flex-col gap-3"><CodingRequestCard status="pending" requestedBy={t('role/promoter')} /><CodingRequestCard status="pending" merchant={sx('محل النور')} /><CodingRequestCard status="pending" merchant={sx('مزرعة الحاج سعيد')} /></div> },
            { id: 'a', label: t('status/approved'), content: <div className="flex flex-col gap-3"><CodingRequestCard status="approved" /></div> },
            { id: 'r', label: t('status/rejected'), content: <GroupList><EmptyState context="requests" /></GroupList> },
          ]} />
        </main>
      </Device>
    );
  },
};

export const Merchants: Story = {
  name: 'Sales rep · merchants list',
  globals: sales,
  render: function R() {
    const t = useT();
    return (
      <Device nav={<BottomNav app="field" active={2} />}>
        <StatusBar /><AppBar title={t('nav/merchants')} />
        <main className="flex flex-col gap-4 px-4 pb-6">
          <SearchField />
          <FilterBar active={[t('status/coded'), 'T2', sx('5 كم')]} />
          <MerchantCard status="coded" distanceKm={0.4} />
          <MerchantCard status="pending" distanceKm={1.2} name={sx('محل النور للأعلاف')} />
          <MerchantCard status="registered" type="farm" distanceKm={3.6} name={sx('مزرعة الحاج سعيد')} />
        </main>
      </Device>
    );
  },
};

export const Team: Story = {
  name: 'Sales supervisor · team',
  globals: sales,
  render: function R() {
    const t = useT();
    const ar = useLocale().locale === 'ar';
    return (
      <Device nav={<BottomNav app="manager" active={1} />}>
        <StatusBar /><AppBar title={t('nav/team')} />
        <main className="flex flex-col gap-5 px-4 pb-6">
          <SegmentedControl aria-label="period" items={[{ id: 'd', label: t('tab/today') }, { id: 'w', label: t('tab/week') }, { id: 'm', label: t('tab/month') }]} />
          <section className="flex flex-col gap-2">
            <SectionHeader title={ar ? 'الأوائل' : 'Top reps'} />
            <GroupList>
              <LeaderboardRow rank={1} score={312} name={sx('كريم علي')} />
              <LeaderboardRow rank={2} score={280} name={sx('منى سعيد')} />
              <LeaderboardRow rank={3} score={244} name={sx('خالد حسن')} />
            </GroupList>
          </section>
          <section className="flex flex-col gap-2">
            <SectionHeader title={ar ? 'كل الفريق' : 'Whole team'} />
            <GroupList>
              <TeamMemberRow presence="online" name={sx('كريم علي')} role={t('role/sales-rep')} kpi={8} />
              <TeamMemberRow presence="online" name={sx('خالد حسن')} role={t('role/sales-rep')} kpi={6} />
              <TeamMemberRow presence="offline" name={sx('منى سعيد')} role={t('role/sales-rep')} kpi={2} />
            </GroupList>
          </section>
        </main>
      </Device>
    );
  },
};
