import type { Metadata } from 'next';
import { Redesign } from '@/prototypes/web-dashboard/redesign/Redesign';

export const metadata: Metadata = { title: 'Dashboard redesign, full size' };

/** The designs alone, without the documentation around them: `site/Shell.tsx` steps aside for this address. */
export default function DashboardRedesignFullPage() {
  return <Redesign />;
}
