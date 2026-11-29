import { type ReactNode } from 'react';
import {
  Modal as AriaModal, ModalOverlay, Dialog, Heading, DialogTrigger, Menu as AriaMenu, MenuItem as AriaMenuItem, MenuTrigger, Popover,
  TooltipTrigger, Tooltip as AriaTooltip, OverlayArrow, type ModalOverlayProps, type MenuItemProps as AriaMenuItemProps, type MenuProps as AriaMenuProps,
} from 'react-aria-components';
import { X, AlertTriangle, HelpCircle, Check } from 'lucide-react';
import { cn } from '../../lib/cn';
import { useT, sx } from '../../i18n';
import { Button } from '../actions/Button';
import { IconButton } from '../actions/IconButton';

export { DialogTrigger, MenuTrigger, TooltipTrigger };

const overlayCls = 'fixed inset-0 z-40 flex bg-scrim data-entering:animate-[aq-fade-up_150ms] data-exiting:opacity-0 data-exiting:transition-opacity';

export interface BottomSheetProps extends Omit<ModalOverlayProps, 'children' | 'className'> {
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Render inline (no portal / overlay) — used for documentation previews. */
  inline?: boolean;
  className?: string;
}

function SheetBody({ title, children, footer, onClose }: { title?: ReactNode; children: ReactNode; footer?: ReactNode; onClose?: () => void }) {
  const t = useT();
  return (
    <>
      <div aria-hidden className="mx-auto mt-2 mb-1 h-1.5 w-10 rounded-full bg-line-strong" />
      {(title || onClose) && (
        <div className="flex items-center gap-2 px-6 pt-2 pb-3">
          {title && <Heading slot="title" className="flex-1 type-title-lg">{title}</Heading>}
          {onClose && <IconButton aria-label={t('action/close')} size="sm" variant="soft" className="bg-muted text-icon-primary" onPress={onClose}><X /></IconButton>}
        </div>
      )}
      <div className="max-h-[60vh] overflow-y-auto px-6 pb-4">{children}</div>
      {footer && <div className="flex gap-3 border-t border-line-subtle px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
    </>
  );
}

/**
 * Mobile bottom sheet: scan result, map pin details, filters. Focus trapped, Esc / scrim tap closes,
 * focus returns to the trigger. Figma: `Bottom Sheet` (Content / List / Actions).
 */
export function BottomSheet({ title, children, footer, inline, className, ...props }: BottomSheetProps) {
  const sheet = 'w-full rounded-t-xl bg-surface-raised text-fg-primary shadow-sheet';
  if (inline) return <div className={cn(sheet, className)}><SheetBody title={title} footer={footer}>{children}</SheetBody></div>;
  return (
    <ModalOverlay isDismissable {...props} className={cn(overlayCls, 'items-end')}>
      <AriaModal className={cn(sheet, 'mx-auto max-w-[480px] data-entering:animate-[aq-slide-up_250ms_var(--ease-standard)]', className)}>
        <Dialog className="outline-none">{({ close }) => <SheetBody title={title} footer={footer} onClose={close}>{children}</SheetBody>}</Dialog>
      </AriaModal>
    </ModalOverlay>
  );
}

export interface ModalProps extends Omit<ModalOverlayProps, 'children' | 'className'> {
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'fullscreen';
  className?: string;
}

/** Centred dialog (gift QR, confirmations). Figma: overlays section. */
export function Modal({ title, children, footer, size = 'sm', className, ...props }: ModalProps) {
  const t = useT();
  return (
    <ModalOverlay isDismissable {...props} className={cn(overlayCls, 'items-center justify-center p-4')}>
      <AriaModal className={cn('w-full rounded-xl bg-surface-raised text-fg-primary shadow-modal data-entering:animate-[aq-pop_200ms]', { sm: 'max-w-[358px]', md: 'max-w-[480px]', fullscreen: 'h-full max-w-none rounded-none' }[size], className)}>
        <Dialog className="flex flex-col gap-4 p-6 outline-none">
          {({ close }) => (
            <>
              <div className="flex items-start gap-2">
                {title && <Heading slot="title" className="flex-1 type-title-lg">{title}</Heading>}
                <IconButton aria-label={t('action/close')} size="sm" className="-m-2" onPress={close}><X /></IconButton>
              </div>
              {children}
              {footer && <div className="flex gap-3">{footer}</div>}
            </>
          )}
        </Dialog>
      </AriaModal>
    </ModalOverlay>
  );
}

export interface AlertDialogProps extends Omit<ModalOverlayProps, 'children' | 'className'> {
  tone?: 'default' | 'destructive';
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  /** Render inline (no overlay) for documentation. */
  inline?: boolean;
}

/**
 * Confirmation ('رفض طلب التكويد؟'). The safe action (cancel) gets initial focus.
 * Figma: `Alert Dialog` (Default / Destructive × Direction).
 */
export function AlertDialog({ tone = 'default', title, description, confirmLabel, cancelLabel, onConfirm, inline, ...props }: AlertDialogProps) {
  const t = useT();
  const body = (close?: () => void) => (
    <div className="flex flex-col items-center gap-3 p-6 text-center">
      <span className={cn('grid size-14 place-items-center rounded-full [&_svg]:size-7', tone === 'destructive' ? 'bg-status-negative-soft text-status-negative-solid' : 'bg-accent-pale text-icon-accent')}>
        {tone === 'destructive' ? <AlertTriangle /> : <HelpCircle />}
      </span>
      <Heading slot="title" className="type-title-lg">{title}</Heading>
      {description && <p className="type-body-md text-fg-secondary">{description}</p>}
      <div className="mt-3 flex w-full gap-3">
        <Button variant="secondary" fullWidth autoFocus onPress={close}>{cancelLabel ?? t('action/cancel')}</Button>
        <Button variant={tone === 'destructive' ? 'destructive' : 'primary'} fullWidth onPress={() => { onConfirm?.(); close?.(); }}>
          {confirmLabel ?? (tone === 'destructive' ? t('action/reject') : t('action/confirm'))}
        </Button>
      </div>
    </div>
  );
  const box = 'w-full max-w-[342px] rounded-xl bg-surface-raised text-fg-primary shadow-modal';
  if (inline) return <div role="alertdialog" aria-label={typeof title === 'string' ? title : undefined} className={box}>{body()}</div>;
  return (
    <ModalOverlay {...props} className={cn(overlayCls, 'items-center justify-center p-4')}>
      <AriaModal className={cn(box, 'data-entering:animate-[aq-pop_200ms]')}>
        <Dialog role="alertdialog" className="outline-none">{({ close }) => body(close)}</Dialog>
      </AriaModal>
    </ModalOverlay>
  );
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, 'className' | 'children'> {
  icon?: ReactNode;
  children: ReactNode;
  isDestructive?: boolean;
}

/** Figma: `Menu Item` (Default / Selected / Destructive / Disabled). */
export function MenuItem({ icon, children, isDestructive, ...props }: MenuItemProps) {
  return (
    <AriaMenuItem
      {...props}
      textValue={typeof children === 'string' ? children : props.textValue}
      className={cn(
        'flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-3 type-body-md outline-none',
        'data-focused:bg-hover data-pressed:bg-pressed data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-selected:font-bold',
        isDestructive ? 'text-fg-negative' : 'text-fg-primary',
        '[&_svg]:size-5 [&_svg]:shrink-0',
      )}
    >
      {({ isSelected }) => (
        <>
          {icon}
          <span className="flex-1">{children}</span>
          {isSelected && <Check className="text-icon-accent" />}
        </>
      )}
    </AriaMenuItem>
  );
}

export interface MenuProps<T extends object> extends Omit<AriaMenuProps<T>, 'className'> {
  /** The element that opens the menu. */
  trigger: ReactNode;
  className?: string;
}

/** Actions on a merchant (edit, request coding…). Figma: `Menu`. */
export function Menu<T extends object>({ trigger, className, ...props }: MenuProps<T>) {
  return (
    <MenuTrigger>
      {trigger}
      <Popover placement="bottom end" className="min-w-56 rounded-lg border border-line-subtle bg-surface-raised p-1.5 shadow-raised data-entering:animate-[aq-fade-up_150ms]">
        <AriaMenu {...props} className={cn('outline-none', className)} />
      </Popover>
    </MenuTrigger>
  );
}

/** Static menu panel (for documentation / custom popovers). */
export function MenuPanel<T extends object>({ className, ...props }: AriaMenuProps<T> & { className?: string }) {
  return <AriaMenu {...props} className={cn('w-64 rounded-lg border border-line-subtle bg-surface-raised p-1.5 shadow-raised outline-none', className)} />;
}

export interface TooltipProps { content: ReactNode; children: ReactNode; placement?: 'top' | 'bottom'; delay?: number }

/** Web admin only (long-press on mobile). Figma: `Tooltip` (Top / Bottom). */
export function Tooltip({ content, children, placement = 'top', delay = 300 }: TooltipProps) {
  return (
    <TooltipTrigger delay={delay}>
      {children}
      <AriaTooltip placement={placement} offset={8} className="max-w-60 rounded-md bg-inverse px-3 py-2 type-caption-md text-fg-inverse shadow-raised data-entering:animate-[aq-fade-up_120ms]">
        <OverlayArrow>
          <svg width={10} height={6} viewBox="0 0 10 6" className="fill-inverse group-data-[placement=bottom]:rotate-180"><path d="M0 0 L5 6 L10 0" /></svg>
        </OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}

/** Dimmed backdrop behind sheets and dialogs (`bg-scrim`: 48% black light / 64% dark). Figma: `Scrim`. */
export function Scrim({ className, children, onPress }: { className?: string; children?: ReactNode; onPress?: () => void }) {
  return (
    <div className={cn('absolute inset-0 flex items-end bg-scrim', className)} onClick={(e) => { if (e.target === e.currentTarget) onPress?.(); }}>
      {children}
    </div>
  );
}
