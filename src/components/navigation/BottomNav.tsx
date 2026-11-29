import { type ReactNode } from 'react';
import { Home, Gift, User, Map, Users, Inbox, BarChart3, Store, Disc3, ScanLine } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, useLocale, type StringKey } from '../../i18n';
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
      <span className="type-caption-md font-bold">{label}</span>
    </button>
  );
}

const apps: Record<'loyalty' | 'field' | 'manager', { key: StringKey; icon: ReactNode; badge?: number }[]> = {
  loyalty: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/rewards', icon: <Gift />, badge: 2 },
    { key: 'loyalty/wheel', icon: <Disc3 /> }, { key: 'nav/profile', icon: <User /> },
  ],
  field: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/map', icon: <Map /> },
    { key: 'nav/merchants', icon: <Store /> }, { key: 'nav/profile', icon: <User /> },
  ],
  manager: [
    { key: 'nav/home', icon: <Home /> }, { key: 'nav/team', icon: <Users /> },
    { key: 'nav/requests', icon: <Inbox />, badge: 5 }, { key: 'nav/reports', icon: <BarChart3 /> }, { key: 'nav/profile', icon: <User /> },
  ],
};

export interface BottomNavProps {
  app?: 'loyalty' | 'field' | 'manager';
  active?: number;
  onChange?: (index: number) => void;
  /** Raised centre button: Scan (loyalty) / Add (field). Managers get a 5th tab instead. */
  showFab?: boolean;
  /** Label under the raised button. */
  fabLabel?: ReactNode;
  onFabPress?: () => void;
  className?: string;
}

/**
 * Redesign v2: white bar with a rounded top and soft shadow, a raised 62px gradient button with a
 * label in the middle (Scan / Add), and a pill indicator on the active tab.
 * Figma: `Bottom Nav` (Loyalty / Field / Manager × Direction).
 */
export function BottomNav({ app = 'loyalty', active = 0, onChange, showFab = app !== 'manager', fabLabel, onFabPress, className }: BottomNavProps) {
  const t = useT();
  const { locale } = useLocale();
  const items = apps[app];
  const render = (i: number) => items[i] && (
    <NavItem key={items[i].key} icon={items[i].icon} label={t(items[i].key)} badge={items[i].badge} isActive={active === i} onPress={() => onChange?.(i)} />
  );
  const label = fabLabel ?? (app === 'loyalty' ? t('action/scan') : (locale === 'ar' ? 'إضافة' : 'Add'));
  return (
    <nav className={cn('relative flex items-start gap-0.5 rounded-t-[28px] bg-nav-bg px-3.5 pb-[22px] pt-2.5 shadow-[0_-6px_24px_var(--aq-shadow-default)]', className)}>
      {render(0)}{render(1)}
      {showFab ? (
        <div className="flex w-[72px] shrink-0 flex-col items-center">
          <button
            type="button"
            onClick={onFabPress}
            aria-label={typeof label === 'string' ? label : undefined}
            className="-mt-8 grid size-[62px] cursor-pointer place-items-center rounded-full border-4 border-nav-bg bg-gradient-brand shadow-fab outline-none transition active:scale-95 focus-visible:focus-ring [&_svg]:size-7"
          >
            {app === 'loyalty' ? <ScanLine strokeWidth={2.25} /> : <Plus strokeWidth={2.5} />}
          </button>
          <span aria-hidden className="mt-1 type-caption-md font-bold text-nav-active">{label}</span>
        </div>
      ) : null}
      {render(2)}{render(3)}{render(4)}
    </nav>
  );
}
