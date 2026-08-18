import type { ReactNode } from 'react';
import { useState } from 'react';
import clsx from 'clsx';
import { IconButton } from '../IconButton';

export interface PromptComposerProps {
  placeholder?: string;
  contextTag?: string;
  onSubmit?: (value: string) => void;
  className?: string;
}

/**
 * PromptComposer — o ponto de entrada de qualquer interação de IA no produto.
 * Placeholder é sempre um exemplo real do domínio do usuário, nunca "Digite
 * uma mensagem". `contextTag` mostra explicitamente o escopo de dados em uso
 * (dataset/modelo) — a IA nunca deve parecer que responde "do nada".
 */
export function PromptComposer({
  placeholder = 'Pergunte sobre o pipeline de vendas…',
  contextTag,
  onSubmit,
  className,
}: PromptComposerProps) {
  const [value, setValue] = useState('');
  return (
    <div
      className={clsx(
        'max-w-2xl rounded-xl border border-border-strong bg-surface-primary p-3.5',
        'focus-within:border-lime focus-within:shadow-[0_0_0_3px_rgba(198,255,0,0.12)]',
        className,
      )}
    >
      <textarea
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-sm text-fg-primary placeholder:text-fg-muted outline-none"
      />
      <div className="mt-2.5 flex items-center justify-between border-t border-border-subtle pt-2.5">
        {contextTag ? (
          <span className="rounded-sm bg-surface-secondary px-2 py-1 font-mono text-[11px] text-fg-muted">
            {contextTag}
          </span>
        ) : (
          <span />
        )}
        <IconButton
          aria-label="Enviar"
          disabled={!value.trim()}
          onClick={() => value.trim() && onSubmit?.(value)}
          className="bg-lime text-neutral-950 hover:bg-lime-hover hover:text-neutral-950 disabled:opacity-30"
        >
          <ArrowIcon />
        </IconButton>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SuggestedPrompt({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border border-border-default px-3 py-1.5 text-[12px] text-fg-secondary',
        'hover:border-border-strong hover:bg-surface-secondary hover:text-fg-primary',
      )}
    >
      <span className="text-purple-soft">✦</span>
      {children}
    </button>
  );
}
