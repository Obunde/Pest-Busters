import type { HTMLAttributes, ReactNode } from 'react';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  narrow?: boolean;
}

export function Container({
  children,
  narrow = false,
  className = '',
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto max-w-full min-w-0 ${
        narrow
          ? 'w-[var(--container-width-narrow)]'
          : 'w-[var(--container-width)]'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
