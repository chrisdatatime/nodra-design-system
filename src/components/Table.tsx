import type { ReactNode } from 'react';
import clsx from 'clsx';

export type Density = 'compact' | 'default' | 'comfortable';

const rowHeight: Record<Density, string> = { compact: 'h-9', default: 'h-12', comfortable: 'h-14' };

export interface Column<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  density?: Density;
  className?: string;
}

/**
 * DataTable — cabeçalho sticky em uso real (aplique `sticky top-0` no wrapper
 * de scroll do produto). Colunas numéricas alinham à direita com tabular-nums.
 * Densidade: compact=36px / default=48px / comfortable=56px de linha.
 */
export function DataTable<T>({ columns, rows, density = 'default', className }: DataTableProps<T>) {
  return (
    <table className={clsx('w-full border-collapse text-[13px]', className)}>
      <thead>
        <tr className="bg-bg-secondary">
          {columns.map((col) => (
            <th
              key={col.key}
              className={clsx(
                'h-10 px-4 font-mono text-[10px] font-medium uppercase tracking-wide text-fg-muted',
                col.align === 'right' ? 'text-right' : 'text-left',
              )}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={clsx(rowHeight[density], 'border-b border-border-subtle hover:bg-surface-secondary')}>
            {columns.map((col) => (
              <td
                key={col.key}
                className={clsx('px-4', col.align === 'right' && 'text-right tabular-nums')}
              >
                {col.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
