import type { Metadata } from 'next';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Web dashboard' };

const full = '/prototypes/web-dashboard/full/';

const tries = [
  'Point at the sidebar and it opens with labels. The grid button next to the logo keeps it open.',
  'The eye next to the total hides the balances. Loyalty has its own eye.',
  'The language button opens its menu. The page itself stays in Georgian.',
  'The sun switches to the dark theme. Its colours are our tokens, not checked against the live dark page.',
];

const differs = [
  'The name, people, amounts, account number and dates are made up. Nothing from a real account is in the project.',
  'Inter replaces Helvetica Neue, and the device’s own font draws the Georgian, so words are slightly wider or narrower.',
  'Under 1280px wide the live page rearranges itself. This copy only stacks the cards.',
  'Links and rows don’t lead anywhere yet.',
];

export default function WebDashboardPage() {
  return (
    <>
      <PageHead eyebrow="Prototypes" title="Web dashboard">
        The main page of mycredo.ge after sign-in, rebuilt 1:1 as it was on 17 December 2026. It is the starting point for the redesign.
      </PageHead>
      <p className="web-open"><a className="btn" href={full} target="_blank">Open full size ↗</a></p>
      <div className="web-frame"><iframe src={full} title="Web dashboard" /></div>
      <h2>What works</h2>
      <ul className="rules">{tries.map(item => <li key={item}><span>{item}</span></li>)}</ul>
      <h2>Where it differs from the live page</h2>
      <ul className="rules">{differs.map(item => <li key={item}><span>{item}</span></li>)}</ul>
    </>
  );
}
