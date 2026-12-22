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
      className={`mx-auto ${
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
