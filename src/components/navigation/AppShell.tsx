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
  greeting?: string;
  notifications?: number;
  onBack?: () => void;
  actions?: ReactNode;
  /** Use the brand app-bar colors (gold / ink / green). Otherwise transparent on canvas. */
  branded?: boolean;
  children?: ReactNode;
  className?: string;
}

/**
 * Top bar. Brand-driven: Loyalty gold, Marketing ink, Sales green (Figma `brand/app-bar/*`).
 * Figma: `App Bar` (Home / Page / Search × Direction). Back arrow mirrors in RTL.
 */
export function AppBar({ type = 'page', title, userName, greeting, notifications, onBack, actions, branded = true, children, className }: AppBarProps) {
  const t = useT();
  return (
    <header className={cn('flex min-h-14 items-center gap-2 px-4 py-2', branded ? 'bg-app-bar-bg text-app-bar-fg' : 'bg-transparent text-fg-primary', className)}>
      {type === 'home' ? (
        <>
          <Avatar name={userName ?? t('sample/person')} size="md" className={branded ? 'bg-app-bar-accent/15 text-current' : ''} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="type-caption-md opacity-80">{greeting ?? t('greeting/evening')}</span>
            <span className="truncate type-title-md">{userName ?? t('sample/person')}</span>
          </div>
          <CountBadge count={notifications}>
            <IconButton aria-label={t('nav/notifications')} className="text-current data-hovered:bg-black/10"><Bell /></IconButton>
          </CountBadge>
        </>
      ) : (
        <>
          {onBack && (
            <IconButton aria-label={t('action/back')} onPress={onBack} className="-ms-2 text-current data-hovered:bg-black/10">
              <ArrowRight className="ltr:rotate-180" />
            </IconButton>
          )}
          {type === 'search' ? (
            children ?? (
              <div className="flex h-11 flex-1 items-center gap-2 rounded-full bg-surface px-4 text-fg-muted">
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
