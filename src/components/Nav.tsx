import type { ReactNode } from 'react';
import clsx from 'clsx';

/* ---------------------------------- Sidebar --------------------------------- */

export interface SidebarProps {
  children: ReactNode;
  /** 264px expandida (padrão) / 72px colapsada (só ícone). */
  collapsed?: boolean;
  className?: string;
}

export function Sidebar({ children, collapsed = false, className }: SidebarProps) {
  return (
    <nav
      className={clsx(
        'flex flex-col gap-0.5 border-r border-border-default bg-bg-secondary p-2.5 transition-[width] duration-200',
        collapsed ? 'w-[72px]' : 'w-[264px]',
        className,
      )}
    >
      {children}
    </nav>
  );
}

export interface NavItemProps {
  icon: ReactNode;
  children: ReactNode;
  active?: boolean;
  collapsed?: boolean;
  href?: string;
}

/** NavItem — ativo = fundo lima a 10% + borda esquerda lima 2px. Reconhecível mesmo colapsado (só a borda + ícone). */
export function NavItem({ icon, children, active = false, collapsed = false, href = '#' }: NavItemProps) {
  return (
    <a
      href={href}
      className={clsx(
        'flex h-10 items-center gap-2.5 rounded-md px-2.5 text-[13px] text-fg-secondary transition-colors',
        active && 'border-l-2 border-lime bg-lime/10 pl-2 text-lime',
        !active && 'hover:bg-surface-secondary hover:text-fg-primary',
      )}
      title={collapsed ? String(children) : undefined}
    >
      <span className="[&>svg]:h-5 [&>svg]:w-5 flex-none">{icon}</span>
      {!collapsed && <span className="truncate">{children}</span>}
    </a>
  );
}

export function NavGroup({ children }: { children: ReactNode }) {
  return (
    <div className="px-2.5 pt-3.5 pb-1.5 font-mono text-[10px] uppercase tracking-wide text-fg-muted">
      {children}
    </div>
  );
}

/* ----------------------------------- Tabs ------------------------------------ */

export interface TabsProps {
  items: string[];
  active: string;
  onChange?: (item: string) => void;
  className?: string;
}

export function Tabs({ items, active, onChange, className }: TabsProps) {
  return (
    <div className={clsx('flex gap-6 border-b border-border-default', className)}>
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onChange?.(item)}
          className={clsx(
            'pb-3 text-[13px] font-semibold border-b-2 -mb-px transition-colors',
            item === active ? 'border-lime text-fg-primary' : 'border-transparent text-fg-secondary hover:text-fg-primary',
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

/* -------------------------------- Breadcrumb ---------------------------------- */

export function Breadcrumb({ items }: { items: string[] }) {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[12px] text-fg-secondary">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-fg-muted">/</span>}
          <span className={i === items.length - 1 ? 'text-fg-primary' : undefined}>{item}</span>
        </span>
      ))}
    </div>
  );
}

/* -------------------------------- Pagination ----------------------------------- */

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange?: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const pages = Array.from({ length: Math.min(totalPages, 3) }, (_, i) => page + i).filter((p) => p <= totalPages);
  return (
    <div className="flex items-center gap-1.5 font-mono text-[12px]">
      <PageBtn onClick={() => onChange?.(page - 1)} disabled={page <= 1}>‹</PageBtn>
      {pages.map((p) => (
        <PageBtn key={p} active={p === page} onClick={() => onChange?.(p)}>{p}</PageBtn>
      ))}
      <PageBtn onClick={() => onChange?.(page + 1)} disabled={page >= totalPages}>›</PageBtn>
      <span className="ml-2 text-fg-muted tabular-nums">Página {page} de {totalPages}</span>
    </div>
  );
}

function PageBtn({ active, children, ...props }: { active?: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={clsx(
        'h-[30px] w-[30px] rounded-sm text-fg-secondary disabled:opacity-30',
        active ? 'border border-border-strong bg-surface-secondary text-lime' : 'hover:bg-surface-secondary',
      )}
      {...props}
    >
      {children}
    </button>
  );
}
