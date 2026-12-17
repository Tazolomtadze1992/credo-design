import type { ReactNode } from 'react';

/** A span that disappears when it has nothing to show. */
export function Line({ className, children }: { className: string; children?: ReactNode }) {
  if (children == null || children === false) return null;
  return <span className={className}>{children}</span>;
}
