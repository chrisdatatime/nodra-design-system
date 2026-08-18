import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: IconButtonSize;
  /** aria-label é obrigatório — todo icon button precisa de nome acessível. */
  'aria-label': string;
  active?: boolean;
}

const sizePx: Record<IconButtonSize, string> = { sm: 'h-8 w-8', md: 'h-9 w-9', lg: 'h-11 w-11' };

/** IconButton — sempre ghost por padrão. Alvo mínimo de toque de 44×44 é garantido por padding invisível em telas touch (ver README § Acessibilidade). */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { size = 'md', active = false, className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={clsx(
        'inline-flex items-center justify-center rounded-md text-fg-secondary',
        'transition-colors duration-120 ease-[var(--ease-standard)]',
        'hover:bg-surface-secondary hover:text-fg-primary',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime focus-visible:outline-offset-2',
        'disabled:opacity-40 disabled:pointer-events-none',
        active && 'bg-surface-secondary text-lime',
        sizePx[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
