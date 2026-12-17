import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/site/PageHead';
import { StatusScreenDemo, StatusScreenStates } from '@/site/StatusScreenDemo';

export const metadata: Metadata = { title: 'Status screen' };

const blocks = [
  ['Mark', 'Always', 'Colour and icon follow the state. Use the clock while money is on its way.'],
  ['Title', 'Always', 'Says what happened. Two lines at most.'],
  ['Text', 'Optional', 'What it means or what happens next. Three lines at most.'],
  ['Recipient, amount, fee', 'Optional, each on its own', 'Money screens only. Leave the fee out when there is none.'],
  ['Details link', 'Optional', 'Opens the full record.'],
  ['Buttons', 'One or two', 'Going home is always there and always last. One button is 56px without an icon, two are 48px with icons.'],
  ['Close', 'Optional', 'Goes home too.'],
];

const rules: { text: string; source?: [label: string, href: string] }[] = [
  { text: 'Say what happens next and when, and link to the record. A done screen is also a receipt.', source: ['GOV.UK, confirmation pages', '/research/fintech/#govuk-confirmation-record'] },
  { text: 'On an error, say what went wrong, what happened to the money and what to do. “An error occurred” alone isn’t enough.', source: ['GOV.UK, error messages', '/research/fintech/#govuk-error-wording'] },
  { text: 'Show success only after the bank has really confirmed it. Until then, use the clock.', source: ['Vercel, optimistic updates', '/research/vercel/#optimistic-not-for-money'] },
  { text: 'Going back from here never sends the money again.', source: ['GOV.UK, back after payment', '/research/fintech/#govuk-back-after-payment'] },
];

const code = `<StatusScreen
  tone="warning"
  icon="clock"
  title="ტრანზაქცია მუშავდება"
  recipient="მიმღები: James Peters"
  amount="100.00$"
  fee="საკომისიო: 5.00$"
  details={{ label: 'დეტალების ნახვა', onClick: openDetails }}
  actions={[
    { label: 'დახმარება', icon: 'support', onClick: openHelp },
    { label: 'მთავარზე დაბრუნება', icon: 'home', onClick: goHome },
  ]}
/>`;

export default function StatusScreenPage() {
  return (
    <>
      <StatusScreenDemo
        head={<PageHead eyebrow="Templates" title="Status screen">The last screen of a flow: it worked, it failed, it’s still going, or there is something to know.</PageHead>}
      />

      <h2>Four states</h2>
      <p className="lead">With the parts the Figma flows use: the loan request has text and a close button, the transfer has the money lines.</p>
      <StatusScreenStates />

      <h2>What goes where</h2>
      <p className="lead">The order never changes. Parts that aren’t needed leave no gap.</p>
      <div className="card tbl plans">
        <table>
          <thead><tr><th>Part</th><th>What it does</th><th>When</th></tr></thead>
          <tbody>{blocks.map(([part, when, what]) => <tr key={part}><td>{part}</td><td>{what}</td><td>{when}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>Why a template <span className="vd warn">Proposed</span></h2>
      <p className="lead">
        It is a whole screen with a fixed order, made of parts we already have: <Link href="/components/result-mark/">Result mark</Link>, <Link href="/components/button/">Button</Link> and <Link href="/components/icon-button/">Icon button</Link>.
        {' '}<Link href="/research/atomic-design/#templates-are-content-skeletons">Atomic Design</Link> calls that a template: it says which blocks appear and their limits, not the words. The mark stays a component because other screens use it too.
      </p>

      <h2>Rules from our research <span className="vd warn">Proposed</span></h2>
      <ul className="rules">
        {rules.map(rule => <li key={rule.text}><span>{rule.text} {rule.source && <Link href={rule.source[1]} style={{ color: 'var(--acc)' }}>{rule.source[0]}</Link>}</span></li>)}
      </ul>

      <h2>Code</h2>
      <div className="card">
        <div className="codehead">StatusScreen<button className="btn" data-copy={code}>Copy</button></div>
        <pre className="code">{code}</pre>
      </div>
    </>
  );
}
