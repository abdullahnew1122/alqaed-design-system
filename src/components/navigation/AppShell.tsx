import { type ReactNode } from 'react';
import { ArrowRight, Bell, Signal, Wifi, BatteryFull, Search } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { IconButton } from '../actions/IconButton';
import { Avatar } from '../data-display/Avatar';
import { CountBadge } from '../data-display/Badge';

/** Phone status bar mock (time, signal, battery) for screen stories. Figma: `Status Bar`. */
export function StatusBar({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <div dir="ltr" className={cn('flex h-11 items-center justify-between px-6 text-[15px] font-semibold', tone === 'dark' ? 'text-fg-primary' : 'text-fg-on-dark', className)}>
      <span className="aq-num">9:41</span>
      <span className="flex items-center gap-1.5 [&_svg]:size-4"><Signal /><Wifi /><BatteryFull /></span>
    </div>
  );
}

export interface AppBarProps {
  type?: 'home' | 'page' | 'search';
  title?: ReactNode;
  /** Home: user name for the greeting. */
  userName?: string;
  /** Home: line above the name (greeting, or role · area for field apps). */
  greeting?: string;
  notifications?: number;
  onBack?: () => void;
  actions?: ReactNode;
  /** @deprecated v2 app bars always sit on the canvas. Kept for compatibility. */
  branded?: boolean;
  children?: ReactNode;
  className?: string;
}

/** 44px round white button used in the v2 app bar (bell, back, actions). */
export function AppBarButton({ label, onPress, children, badge }: { label: string; onPress?: () => void; children: ReactNode; badge?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPress}
      className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line-subtle bg-surface text-icon-primary shadow-card outline-none transition active:scale-95 focus-visible:focus-ring [&_svg]:size-6"
    >
      {children}
      {badge && <span aria-hidden className="absolute right-2.5 top-2 size-2.5 rounded-full bg-status-negative-solid ring-2 ring-surface" />}
    </button>
  );
}

/** Gradient initials avatar used on the v2 home app bar. */
function GradientAvatar({ name }: { name: string }) {
  return (
    <span role="img" aria-label={name} className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-brand type-title-md shadow-card">
      <span aria-hidden>{name.trim()[0]}</span>
    </span>
  );
}

/**
 * Top bar (redesign v2): sits on the canvas color with no colored band, round white 44px buttons
 * and a gradient avatar on Home. Figma: `App Bar` (Home / Page / Search × Direction). Back arrow mirrors in RTL.
 */
export function AppBar({ type = 'page', title, userName, greeting, notifications, onBack, actions, children, className }: AppBarProps) {
  const t = useT();
  const name = userName ?? t('sample/person');
  return (
    <header className={cn('flex min-h-[68px] items-center gap-3 bg-app-bar-bg px-4 py-3 text-app-bar-fg', className)}>
      {type === 'home' ? (
        <>
          <GradientAvatar name={name} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate type-caption-md text-fg-secondary">{greeting ?? t('greeting/evening')}</span>
            <span className="truncate type-title-md font-bold">{name}</span>
          </div>
          {actions}
          <AppBarButton label={t('nav/notifications')} badge={!!notifications}><Bell /></AppBarButton>
        </>
      ) : (
        <>
          {onBack && <AppBarButton label={t('action/back')} onPress={onBack}><ArrowRight className="ltr:rotate-180" /></AppBarButton>}
          {type === 'search' ? (
            children ?? (
              <div className="flex h-11 flex-1 items-center gap-2 rounded-full border border-line-subtle bg-surface px-4 text-fg-secondary">
                <Search className="size-5" /><span className="type-body-md">{t('field/search-merchant')}</span>
              </div>
            )
          ) : (
            <h1 className="flex-1 truncate type-title-lg">{title}</h1>
          )}
          {actions}
        </>
      )}
    </header>
  );
}

export interface PageHeaderProps { title: ReactNode; subtitle?: ReactNode; onBack?: () => void; actions?: ReactNode; className?: string }

/** Large in-page title with back button (mirrored in RTL). Figma: `Page Header`. */
export function PageHeader({ title, subtitle, onBack, actions, className }: PageHeaderProps) {
  const t = useT();
  return (
    <div className={cn('flex flex-col gap-3 px-4 pb-4 pt-2', className)}>
      <div className="flex items-center justify-between">
        {onBack ? (
          <IconButton aria-label={t('action/back')} variant="outline" size="sm" onPress={onBack}><ArrowRight className="ltr:rotate-180" /></IconButton>
        ) : <span />}
        <div className="flex gap-1">{actions}</div>
      </div>
      <div>
        <h1 className="type-display-md text-fg-primary">{title}</h1>
        {subtitle && <p className="type-body-md text-fg-secondary">{subtitle}</p>}
      </div>
    </div>
  );
}

/** Carousel page indicator. Figma: `Pagination Dots`. */
export function PaginationDots({ count = 3, active = 0, className }: { count?: number; active?: number; className?: string }) {
  return (
    <div role="tablist" className={cn('flex items-center justify-center gap-1.5', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} role="tab" aria-label={`${i + 1} / ${count}`} aria-selected={i === active} className={cn('h-2 rounded-full transition-all duration-200', i === active ? 'w-6 bg-accent' : 'w-2 bg-control-track')} />
      ))}
    </div>
  );
}
