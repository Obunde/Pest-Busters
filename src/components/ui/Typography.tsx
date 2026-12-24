import type { HTMLAttributes, ReactNode } from 'react';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  inverse?: boolean;
}

export function DisplayHeading({
  children,
  inverse = false,
  className = '',
  ...props
}: HeadingProps) {
  return (
    <h1
      className={`break-words text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] ${
        inverse ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text)]'
      } ${className}`}
      {...props}
    >
      {children}
    </h1>
  );
}

export function SectionHeading({
  children,
  inverse = false,
  className = '',
  ...props
}: HeadingProps) {
  return (
    <h2
      className={`break-words text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.025em] ${
        inverse ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text)]'
      } ${className}`}
      {...props}
    >
      {children}
    </h2>
  );
}

export function CardHeading({
  children,
  inverse = false,
  className = '',
  ...props
}: HeadingProps) {
  return (
    <h3
      className={`text-[19px] font-bold leading-[1.3] tracking-[-0.015em] ${
        inverse ? 'text-[var(--color-text-inverse)]' : 'text-[var(--color-text)]'
      } ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export interface ProseProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  muted?: boolean;
  inverse?: boolean;
}

export function BodyText({
  children,
  muted = true,
  inverse = false,
  className = '',
  ...props
}: ProseProps) {
  const colorClass = inverse
    ? 'text-[var(--color-forest-text-muted)]'
    : muted
      ? 'text-[var(--color-text-muted)]'
      : 'text-[var(--color-text)]';

  return (
    <p className={`text-[15px] leading-[1.65] ${colorClass} ${className}`} {...props}>
      {children}
    </p>
  );
}
