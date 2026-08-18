import type { ReactNode } from 'react';
import clsx from 'clsx';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  variant?: AlertVariant;
  title: string;
  children?: ReactNode;
  className?: string;
}

const variantClasses: Record<AlertVariant, string> = {
  info: 'border-info bg-info-bg',
  success: 'border-success bg-success-bg',
  warning: 'border-warning bg-warning-bg',
  error: 'border-error bg-error-bg',
};

/** Alert — persistente, contextual à seção. Para mensagens transitórias, use Toast. */
export function Alert({ variant = 'info', title, children, className }: AlertProps) {
  return (
    <div className={clsx('max-w-xl rounded-md border-l-[3px] p-4', variantClasses[variant], className)}>
      <p className="text-[15px] font-semibold text-fg-primary">{title}</p>
      {children && <p className="mt-0.5 text-sm text-fg-secondary">{children}</p>}
    </div>
  );
}

export interface ToastProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Toast — 320px, canto inferior direito, auto-dismiss em 5s. Entrada: translateY(8px)→0 + opacity, 200ms. */
export function Toast({ icon, children, className }: ToastProps) {
  return (
    <div
      className={clsx(
        'flex w-80 items-start gap-2.5 rounded-md bg-surface-elevated p-3.5 text-[13px] text-fg-primary',
        className,
      )}
      style={{ boxShadow: 'var(--shadow-e3)' }}
      role="status"
    >
      {icon}
      <span>{children}</span>
    </div>
  );
}
