import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

const controlBase =
  'w-full rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-3.5 py-2.5 text-[15px] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70 focus:border-[var(--color-emerald)] focus:outline-none focus:ring-2 focus:ring-[var(--color-emerald)]/20';

export interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

export function InputField({ label, id, error, className = '', ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[14px] font-semibold text-[var(--color-text)]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className={`${controlBase} min-h-[44px] ${
          error ? 'border-[var(--color-danger)]' : ''
        } ${className}`}
        {...props}
      />
      {error ? (
        <p className="text-[13px] font-medium text-[var(--color-danger)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  options: Array<{ label: string; value: string }>;
  error?: string;
}

export function SelectField({
  label,
  id,
  options,
  error,
  className = '',
  ...props
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[14px] font-semibold text-[var(--color-text)]"
      >
        {label}
      </label>
      <select
        id={id}
        aria-invalid={Boolean(error)}
        className={`${controlBase} min-h-[44px] ${
          error ? 'border-[var(--color-danger)]' : ''
        } ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-[13px] font-medium text-[var(--color-danger)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  error?: string;
}

export function TextareaField({
  label,
  id,
  error,
  className = '',
  ...props
}: TextareaFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[14px] font-semibold text-[var(--color-text)]"
      >
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        className={`${controlBase} min-h-[116px] resize-y ${
          error ? 'border-[var(--color-danger)]' : ''
        } ${className}`}
        {...props}
      />
      {error ? (
        <p className="text-[13px] font-medium text-[var(--color-danger)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
