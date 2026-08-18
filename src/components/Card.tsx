import type { ReactNode } from 'react';
import clsx from 'clsx';

export interface CardProps {
  children: ReactNode;
  /** Elevação de destaque: aplica a sombra offset de assinatura. Use em NO MÁXIMO 1 card por tela. */
  featured?: boolean;
  className?: string;
}

/** Card — superfície base (elevation-1: borda apenas, sem sombra). */
export function Card({ children, featured = false, className }: CardProps) {
  return (
    <div
      className={clsx('rounded-lg border border-border-default bg-surface-primary p-6', className)}
      style={featured ? { boxShadow: 'var(--shadow-offset)' } : undefined}
    >
      {children}
    </div>
  );
}

export interface KpiCardProps {
  label: string;
  value: string;
  trend?: { value: string; positive: boolean };
  className?: string;
}

/**
 * KpiCard — número sempre tabular. `trend.positive` descreve se ESTE número
 * subindo é bom, não a direção da seta — em custo/latência a lógica inverte.
 */
export function KpiCard({ label, value, trend, className }: KpiCardProps) {
  return (
    <Card className={className}>
      <span className="font-mono text-[10px] uppercase tracking-wide text-fg-muted">{label}</span>
      <div className="my-1.5 font-display text-[32px] font-extrabold tabular-nums">{value}</div>
      {trend && (
        <span
          className={clsx(
            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs tabular-nums',
            trend.positive ? 'bg-success-bg text-success-fg' : 'bg-error-bg text-error-fg',
          )}
        >
          {trend.positive ? '▲' : '▼'} {trend.value}
        </span>
      )}
    </Card>
  );
}
