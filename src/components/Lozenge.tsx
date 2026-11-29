import type { ReactNode } from 'react';

type LozengeAppearance = 'neutral' | 'brand';

interface LozengeProps {
  children: ReactNode;
  appearance?: LozengeAppearance;
}

export function Lozenge({ children, appearance = 'neutral' }: LozengeProps) {
  const styles =
    appearance === 'brand'
      ? 'bg-[var(--ads-brand-subtle)] text-[var(--ads-brand-text)]'
      : 'bg-[var(--ads-surface-neutral)] text-[var(--ads-text-subtle)]';

  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-1.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${styles}`}
    >
      {children}
    </span>
  );
}
