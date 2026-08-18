import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';

const ctrlBase = clsx(
  'h-10 rounded-sm border bg-surface-primary px-3 text-[13px] text-fg-primary placeholder:text-fg-muted',
  'border-border-default transition-colors duration-120',
  'hover:border-border-strong',
  'focus:outline-none focus:border-lime focus:shadow-[0_0_0_3px_rgba(198,255,0,0.15)]',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-surface-secondary',
);

export interface FieldProps {
  label: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Field — wrapper de label + controle + helper/error.
 * Rótulo estático acima do campo (sem floating label) — escolha deliberada
 * de simplicidade e acessibilidade.
 */
export function Field({ label, required, helper, error, children, className }: FieldProps) {
  return (
    <div className={clsx('flex max-w-xs flex-col gap-1.5', className)}>
      <label className="text-[13px] font-semibold text-fg-primary">
        {label}
        {required && <span className="ml-0.5 text-lime">*</span>}
      </label>
      {children}
      {error ? (
        <span className="font-mono text-[11px] text-error-fg">{error}</span>
      ) : helper ? (
        <span className="font-mono text-[11px] text-fg-secondary">{helper}</span>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, className, ...props },
  ref,
) {
  return <input ref={ref} className={clsx(ctrlBase, invalid && 'border-error', className)} {...props} />;
});

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return <textarea ref={ref} className={clsx(ctrlBase, 'h-auto py-2.5', className)} {...props} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...props }, ref) {
    return (
      <select ref={ref} className={clsx(ctrlBase, 'pr-8', className)} {...props}>
        {children}
      </select>
    );
  },
);

export function Checkbox(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="checkbox" className="h-[18px] w-[18px] accent-lime" {...props} />;
}

export function Radio(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input type="radio" className="h-[18px] w-[18px] accent-lime" {...props} />;
}

export interface SwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  'aria-label': string;
}

/** Switch — track 40×22, thumb 18px, transição 180ms (motion "standard"). */
export function Switch({ checked = false, onChange, ...props }: SwitchProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={clsx(
        'relative h-[22px] w-10 rounded-full transition-colors duration-180',
        checked ? 'bg-lime' : 'bg-neutral-700',
      )}
      {...props}
    >
      <span
        className={clsx(
          'absolute top-0.5 left-0.5 h-[18px] w-[18px] rounded-full bg-white transition-transform duration-180 ease-[var(--ease-standard)]',
          checked && 'translate-x-[18px]',
        )}
      />
    </button>
  );
}
