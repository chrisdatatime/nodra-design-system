import type { ReactNode } from 'react';
import clsx from 'clsx';
import { Symbol } from '../Symbol';
import { IconButton } from '../IconButton';

export interface Source {
  id: number;
  name: string;
}

export interface AIResponseProps {
  children: ReactNode;
  meta?: string;
  sources?: Source[];
  onRegenerate?: () => void;
  onCopy?: () => void;
  className?: string;
}

/**
 * AIResponse — NÃO é uma bolha de chat. É um bloco de conteúdo comum que
 * abre com um marcador discreto (símbolo + "NODRA AI") e flui como
 * tipografia normal do produto — headings, tabelas e gráficos reais podem
 * aparecer dentro dela como qualquer outro conteúdo.
 *
 * Pelo menos 1 fonte fica sempre visível sem exigir clique extra.
 */
export function AIResponse({ children, meta, sources = [], onRegenerate, onCopy, className }: AIResponseProps) {
  return (
    <div className={clsx('max-w-2xl', className)}>
      <div className="mb-2.5 flex items-center gap-2">
        <Symbol size={20} bg="#7A2BFF" fg="#F3ECD9" radius={5} />
        <span className="font-mono text-[10px] uppercase tracking-wide text-purple-soft">NODRA AI</span>
        {meta && <span className="ml-auto font-mono text-[10px] text-fg-muted tabular-nums">{meta}</span>}
      </div>

      <div className="text-[14px] leading-7 text-fg-secondary">{children}</div>

      {sources.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {sources.map((s) => (
            <span key={s.id} className="font-mono text-[11px] text-fg-muted">
              [{s.id}] {s.name}
            </span>
          ))}
        </div>
      )}

      <div className="mt-2.5 flex gap-3.5">
        <IconButton size="sm" aria-label="Regenerar resposta" onClick={onRegenerate}>
          <RefreshIcon />
        </IconButton>
        <IconButton size="sm" aria-label="Copiar resposta" onClick={onCopy}>
          <CopyIcon />
        </IconButton>
        <IconButton size="sm" aria-label="Resposta útil">
          <ThumbUpIcon />
        </IconButton>
        <IconButton size="sm" aria-label="Resposta não útil">
          <ThumbDownIcon />
        </IconButton>
      </div>
    </div>
  );
}

/** Citação inline — use como <Cite id={1} /> logo após a frase que ela sustenta. */
export function Cite({ id }: { id: number }) {
  return <sup className="font-mono text-[10px] text-purple-soft">[{id}]</sup>;
}

/**
 * ThinkingDots — substitui a área de resposta enquanto a IA gera conteúdo.
 * Os 4 nós do símbolo pulsam em sequência (150ms de defasagem cada) — nunca
 * um spinner genérico. Em prefers-reduced-motion os pontos ficam estáticos
 * a 60% de opacidade.
 */
export function ThinkingDots() {
  return (
    <div className="flex gap-1.5 py-2.5" aria-label="Gerando resposta" role="status">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="h-[7px] w-[7px] rounded-full bg-purple-soft motion-safe:animate-[nodra-pulse_1.2s_ease-in-out_infinite] motion-reduce:opacity-60"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
      <path d="M23 4v6h-6M1 20v-6h6" />
      <path d="M3.5 9a9 9 0 0114.85-3.36L23 10M1 14l4.65 4.36A9 9 0 0020.5 15" />
    </svg>
  );
}
function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}
function ThumbUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4">
      <path d="M7 10v12M15 5.88L14 10h5.83a2 2 0 011.92 2.56l-2.33 8A2 2 0 0117.5 22H4a2 2 0 01-2-2v-8a2 2 0 012-2h2.76a2 2 0 001.79-1.11L12 2a3.13 3.13 0 013 3.88z" />
    </svg>
  );
}
function ThumbDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4 rotate-180">
      <path d="M7 10v12M15 5.88L14 10h5.83a2 2 0 011.92 2.56l-2.33 8A2 2 0 0117.5 22H4a2 2 0 01-2-2v-8a2 2 0 012-2h2.76a2 2 0 001.79-1.11L12 2a3.13 3.13 0 013 3.88z" />
    </svg>
  );
}
