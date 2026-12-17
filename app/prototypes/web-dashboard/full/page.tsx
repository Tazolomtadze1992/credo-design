import type { Metadata } from 'next';
import { Dashboard } from '@/prototypes/web-dashboard/Dashboard';

export const metadata: Metadata = { title: 'Web dashboard, full size' };

/** The dashboard alone, without the documentation around it: `site/Shell.tsx` steps aside for this address. */
export default function WebDashboardFullPage() {
  return <Dashboard />;
}
