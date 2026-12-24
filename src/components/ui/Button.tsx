import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '@/src/lib/router';

export type ButtonVariant =
  | 'primary'
  | 'white'
  | 'outline-light'
  | 'outline-dark'
  | 'forest'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-emerald)] text-[var(--color-white)] hover:bg-[var(--color-emerald-hover)] border border-transparent',
  white:
    'bg-[var(--color-white)] text-[var(--color-forest-dark)] hover:bg-[var(--color-surface)] border border-transparent',
  'outline-light':
    'bg-transparent text-[var(--color-white)] border border-[var(--color-forest-border)] hover:bg-[var(--color-forest-dark)]',
  'outline-dark':
    'bg-transparent text-[var(--color-forest)] border border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]',
  forest:
    'bg-[var(--color-forest)] text-[var(--color-white)] hover:bg-[var(--color-forest-dark)] border border-transparent',
  ghost:
    'bg-transparent text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)] border border-transparent px-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-[13px]',
  md: 'min-h-[44px] px-5 py-2.5 text-[14px]',
  lg: 'min-h-[48px] px-6 py-3 text-[15px]',
};

const baseClasses =
  'inline-flex max-w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] text-center font-semibold leading-snug whitespace-normal sm:whitespace-nowrap sm:shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-emerald)] disabled:opacity-50 disabled:cursor-not-allowed';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
