import { type ReactNode } from 'react';
import { Home, Gift, History, User, Map, Users, FileCheck2, BarChart3, Store } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, type StringKey } from '../../i18n';
import { FAB } from '../actions/FAB';
import { Plus } from 'lucide-react';

export interface NavItemProps {
  icon: ReactNode;
  label: ReactNode;
  isActive?: boolean;
  badge?: number | boolean;
  onPress?: () => void;
}

/** Bottom-nav destination. Active = brand text + soft pill indicator. Figma: `Nav Item` (Active Yes/No, Badge). */
export function NavItem({ icon, label, isActive, badge, onPress }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      aria-current={isActive ? 'page' : undefined}
      className={cn('group flex min-w-16 flex-1 cursor-pointer flex-col items-center gap-1 rounded-lg py-1.5 outline-none focus-visible:focus-ring', isActive ? 'text-nav-active' : 'text-nav-inactive')}
    >
      <span className={cn('relative grid h-8 w-14 place-items-center rounded-full transition-colors duration-200 [&_svg]:size-6', isActive && 'bg-nav-active-indicator')}>
        {icon}
        {badge ? (
          <span className={cn('aq-num absolute -top-0.5 end-2.5 grid place-items-center rounded-full bg-status-negative-solid text-[10px] font-bold text-white ring-2 ring-nav-bg', badge === true ? 'size-2.5' : 'h-4 min-w-4 px-1')}>
            {badge === true ? '' : badge}
          </span>
        ) : null}
      </span>
      <span className={cn('type-caption-md', isActive && 'font-bold')}>{label}</span>
    </button>
  );
}

const apps: Record<'loyalty' | 'field' | 'manager', { key: StringKey; icon: ReactNode; badge?: number }[]> = {
  loyalty: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/rewards', icon: <Gift />, badge: 2 },
    { key: 'nav/history', icon: <History /> }, { key: 'nav/profile', icon: <User /> },
  ],
  field: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/map', icon: <Map /> },
    { key: 'nav/merchants', icon: <Store /> }, { key: 'nav/profile', icon: <User /> },
  ],
  manager: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/team', icon: <Users /> },
    { key: 'nav/requests', icon: <FileCheck2 />, badge: 5 }, { key: 'nav/reports', icon: <BarChart3 /> },
  ],
};

export interface BottomNavProps {
  app?: 'loyalty' | 'field' | 'manager';
  active?: number;
  onChange?: (index: number) => void;
  /** Centre FAB: Scan (loyalty) / New visit (field). Managers have no FAB. */
  showFab?: boolean;
  onFabPress?: () => void;
  className?: string;
}

/** 4 destinations with a centred 64px FAB slot. Figma: `Bottom Nav` (Loyalty / Field / Manager). */
export function BottomNav({ app = 'loyalty', active = 0, onChange, showFab = app !== 'manager', onFabPress, className }: BottomNavProps) {
  const t = useT();
  const items = apps[app];
  const render = (i: number) => (
    <NavItem key={items[i].key} icon={items[i].icon} label={t(items[i].key)} badge={items[i].badge} isActive={active === i} onPress={() => onChange?.(i)} />
  );
  return (
    <nav className={cn('relative flex h-[72px] items-center gap-1 border-t border-line-subtle bg-nav-bg px-2 pb-1', className)}>
      {render(0)}{render(1)}
      {showFab && (
        <div className="relative -mt-10 flex w-20 shrink-0 justify-center">
          <FAB
            styleVariant={app === 'loyalty' ? 'gradient' : 'accent'}
            aria-label={app === 'loyalty' ? t('action/scan') : t('action/new-visit')}
            icon={app === 'loyalty' ? undefined : <Plus strokeWidth={2.5} />}
            onPress={onFabPress}
            className="ring-4 ring-canvas"
          />
        </div>
      )}
      {render(2)}{render(3)}
    </nav>
  );
}
