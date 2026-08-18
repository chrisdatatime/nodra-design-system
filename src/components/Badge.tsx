import type { ReactNode } from 'react';
import clsx from 'clsx';

export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'ai';

export interface BadgeProps {
  variant?: BadgeVariant;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-secondary text-fg-secondary border border-border-default',
  success: 'bg-success-bg text-success-fg border border-success-border',
  warning: 'bg-warning-bg text-warning-fg border border-warning-border',
  error: 'bg-error-bg text-error-fg border border-error-border',
  info: 'bg-info-bg text-info-fg border border-info-border',
  ai: 'bg-transparent text-purple-soft border border-purple',
};

/**
 * Badge — linguagem de status consistente. Nunca comunicar estado só por
 * cor: o texto do rótulo é sempre semântico ("Ativo", "Falha"), a cor reforça.
 */
export function Badge({ variant = 'neutral', icon, children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1',
        'font-mono text-[11px] font-semibold uppercase tracking-wide',
        variantClasses[variant],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export interface StatusDotProps {
  variant?: Exclude<BadgeVariant, 'ai' | 'neutral'> | 'neutral';
  label: string;
  className?: string;
}

const dotColor: Record<string, string> = {
  neutral: 'bg-neutral-500',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-info',
};

/** StatusDot — ponto + rótulo, usado em tabelas densas em vez do Badge (menos peso visual por linha). */
export function StatusDot({ variant = 'neutral', label, className }: StatusDotProps) {
  return (
    <span className={clsx('inline-flex items-center gap-2 text-[13px]', className)}>
      <span className={clsx('h-[7px] w-[7px] rounded-full', dotColor[variant])} />
      {label}
    </span>
  );
}
