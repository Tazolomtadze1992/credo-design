import type { ReactNode } from 'react';
import { capitals, spoken } from '@/system/lib/capitals';

/** Small capitals above a group, with an optional link. */
export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="pt-section">
      <h2 aria-label={spoken(children)}>{capitals(children)}</h2>
      {action}
    </div>
  );
}
