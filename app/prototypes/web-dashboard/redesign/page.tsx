import type { Metadata } from 'next';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Dashboard redesign' };

const full = '/prototypes/web-dashboard/redesign/full/';

const tries = [
  'DialKit on the right tunes it: theme, greys, text size, density, corners, colours, and the parts of the page.',
  '“Customer” switches between a fuller account and today’s 8,46 ₾. The design should hold for both.',
  'Shift + F shows every distance on the page, in pixels. Press it again to hide them.',
  'Drag across the balance line to measure any stretch of it.',
];

export default function DashboardRedesignPage() {
  return (
    <>
      <PageHead eyebrow="Prototypes" title="Dashboard redesign">
        Desk, a design for the web bank’s main page, full size. It shows everything today’s page shows. It is proposed. Its look follows Wealthsimple’s web app. The analysis behind it is in docs/dashboard-redesign.md.
      </PageHead>
      <p className="web-open"><a className="btn" href={full} target="_blank">Open full size ↗</a></p>
      <div className="web-frame"><iframe src={full} title="Dashboard redesign" /></div>
      <h2>How to look at it</h2>
      <ul className="rules">{tries.map(item => <li key={item}><span>{item}</span></li>)}</ul>
    </>
  );
}
