import { type ReactNode } from 'react';
import { Inbox, SearchX, Gift, FileClock, WifiOff, ServerCrash, MapPinOff, Camera, MapPin, Bell, RefreshCw, CloudOff, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT } from '../../i18n';
import { Button } from '../actions/Button';
import { Spinner } from '../actions/Spinner';

interface StateShellProps { icon: ReactNode; title: ReactNode; body?: ReactNode; action?: ReactNode; tone?: 'neutral' | 'negative' | 'accent'; className?: string }

function StateShell({ icon, title, body, action, tone = 'neutral', className }: StateShellProps) {
  return (
    <div className={cn('flex flex-col items-center gap-3 px-6 py-10 text-center', className)}>
      <span className={cn('mb-2 grid size-20 place-items-center rounded-full [&_svg]:size-9', {
        neutral: 'bg-muted text-icon-secondary', negative: 'bg-status-negative-soft text-status-negative-solid', accent: 'bg-accent-pale text-icon-accent',
      }[tone])}>{icon}</span>
      <h3 className="type-title-lg text-fg-primary">{title}</h3>
      {body && <p className="max-w-72 type-body-md text-fg-secondary">{body}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export interface EmptyStateProps { context?: 'generic' | 'requests' | 'search' | 'rewards'; title?: ReactNode; body?: ReactNode; action?: ReactNode; className?: string }

/** Nothing to show yet. Figma: `Empty State` (Generic / Requests / Search / Rewards). */
export function EmptyState({ context = 'generic', title, body, action, className }: EmptyStateProps) {
  const t = useT();
  const icon = { generic: <Inbox />, requests: <FileClock />, search: <SearchX />, rewards: <Gift /> }[context];
  return <StateShell icon={icon} tone={context === 'rewards' ? 'accent' : 'neutral'} title={title ?? (context === 'requests' ? t('state/no-requests') : t('state/empty-title'))} body={body ?? t('state/empty-body')} action={action} className={className} />;
}

export interface ErrorStateProps { type?: 'network' | 'server' | 'not-found'; onRetry?: () => void; className?: string }

/** Figma: `Error State` (Network / Server / Not Found) with retry. */
export function ErrorState({ type = 'network', onRetry, className }: ErrorStateProps) {
  const t = useT();
  const icon = { network: <WifiOff />, server: <ServerCrash />, 'not-found': <MapPinOff /> }[type];
  return (
    <StateShell icon={icon} tone="negative" title={t('state/error-title')} body={t('state/error-body')} className={className}
      action={onRetry && <Button variant="secondary" startContent={<RefreshCw className="size-4" />} onPress={onRetry}>{t('action/retry')}</Button>} />
  );
}

export interface PermissionStateProps { permission?: 'camera' | 'location' | 'notifications'; onOpenSettings?: () => void; className?: string }

/** Asks the user to grant OS permission. Figma: `Permission State`. */
export function PermissionState({ permission = 'camera', onOpenSettings, className }: PermissionStateProps) {
  const t = useT();
  const icon = { camera: <Camera />, location: <MapPin />, notifications: <Bell /> }[permission];
  const title = permission === 'location' ? t('state/permission-location') : permission === 'camera' ? t('state/permission-camera') : t('nav/notifications');
  return <StateShell icon={icon} tone="accent" title={title} body={t('sample/body')} className={className} action={<Button onPress={onOpenSettings}>{t('action/open-settings')}</Button>} />;
}

export interface OfflineBannerProps { state?: 'offline' | 'syncing' | 'failed'; pendingCount?: number; onRetry?: () => void; className?: string }

/** Sticky banner under the app bar. Offline is not an error, so it is neutral, not red. Figma: `Offline Banner`. */
export function OfflineBanner({ state = 'offline', pendingCount = 0, onRetry, className }: OfflineBannerProps) {
  const t = useT();
  const cfg = {
    offline: { cls: 'bg-inverse text-fg-inverse', icon: <CloudOff className="size-4" />, text: t('state/offline-title'), sub: t('state/offline-body') },
    syncing: { cls: 'bg-status-info-soft text-fg-info', icon: <Spinner size="sm" tone="current" />, text: t('status/syncing'), sub: pendingCount ? `${pendingCount}` : undefined },
    failed: { cls: 'bg-status-negative-soft text-fg-negative', icon: <AlertTriangle className="size-4" />, text: t('toast/error'), sub: undefined },
  }[state];
  return (
    <div role="status" className={cn('flex min-h-11 w-full items-center gap-2 px-4 py-2', cfg.cls, className)}>
      {cfg.icon}
      <span className="type-body-sm font-bold">{cfg.text}</span>
      {cfg.sub && <span className={cn('type-caption-md opacity-80', state === 'syncing' && 'aq-num')}>{cfg.sub}</span>}
      {state === 'failed' && onRetry && (
        <button type="button" onClick={onRetry} className="ms-auto cursor-pointer rounded-md px-2 py-1 type-button-sm underline outline-none focus-visible:focus-ring">{t('action/retry')}</button>
      )}
    </div>
  );
}
