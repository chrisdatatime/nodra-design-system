import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive' | 'ai';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Substitui o conteúdo por um spinner e desabilita a interação. Largura fica travada. */
  loading?: boolean;
}

/**
 * Button — 6 variantes, significado fixo por cor.
 *
 * primary     → a única ação primária de uma seção (fundo lima)
 * secondary   → ação alternativa de mesmo peso
 * tertiary    → ação de apoio dentro de um card
 * ghost       → ação de baixa ênfase (cancelar)
 * destructive → ação irreversível
 * ai          → ação proposta ou executada por IA (borda roxa) — nunca usar
 *               a borda roxa em botões que não envolvem IA.
 *
 * Regra: no máximo 1 botão `primary` visível por seção.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, disabled, className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center gap-2 font-body font-semibold rounded-md',
        'transition-[background-color,border-color,transform,opacity] duration-120 ease-[var(--ease-standard)]',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime focus-visible:outline-offset-2',
        'disabled:opacity-40 disabled:pointer-events-none',
        sizeClasses[size],
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {loading ? <Spinner /> : children}
    </button>
  );
});

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-[15px]',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-lime text-neutral-950 hover:bg-lime-hover hover:-translate-y-px active:bg-lime-active active:translate-y-0',
  secondary: 'bg-transparent text-fg-primary border-[1.5px] border-border-strong hover:border-lime hover:bg-surface-secondary',
  tertiary: 'bg-surface-secondary text-fg-primary hover:bg-neutral-800',
  ghost: 'bg-transparent text-fg-secondary hover:text-fg-primary hover:bg-white/5',
  destructive: 'bg-error text-white hover:brightness-90',
  ai: 'bg-transparent text-fg-primary border-[1.5px] border-purple hover:bg-purple/10',
};

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-90" d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
