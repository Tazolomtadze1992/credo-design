import type { ReactNode } from 'react';
import type { Verdict } from '@/content';

const marks: Record<Verdict, string> = { pass: '✓', warn: '!', fail: '×' };

export function VerdictTag({ verdict, children }: { verdict: Verdict; children: ReactNode }) {
  return <span className={`vd ${verdict}`}>{marks[verdict]} {children}</span>;
}
