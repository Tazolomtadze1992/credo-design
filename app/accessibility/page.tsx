import type { Metadata } from 'next';
import { colorNamed, HIG_URL, surface, type Verdict } from '@/content';
import { contrast } from '@/site/contrast';
import { PageHead, Rules } from '@/site/PageHead';
import { VerdictTag } from '@/site/VerdictTag';

export const metadata: Metadata = { title: 'Accessibility' };

const textColors = [
  ['gray-900', 'Primary text'],
  ['gray-700', 'Secondary text'],
  ['gray-600', 'Tertiary text'],
  ['gray-500', 'Helper text'],
  ['gray-400', 'Placeholder'],
  ['secondary-500', 'Links, selection'],
  ['primary-500', 'Brand orange text'],
  ['negative-500', 'Error text'],
  ['positive-500', 'Income, success text'],
  ['notice-500', 'Warning text'],
  ['informative-500', 'Info text'],
];

const targets: { control: string; size: string; verdict: Verdict; status: string }[] = [
  { control: 'Button large / medium', size: '56 / 48px', verdict: 'pass', status: 'Meets 44pt' },
  { control: 'Button small', size: '40px', verdict: 'pass', status: 'Tap area is 44pt' },
  { control: 'Icon button', size: '48 / 40px', verdict: 'pass', status: 'Tap area of the 40px variant is 44pt' },
  { control: 'Checkbox, radio', size: '20px', verdict: 'pass', status: 'Tap area is 44pt, label included' },
  { control: 'Switch', size: '44×24', verdict: 'pass', status: 'Tap area is 44pt' },
  { control: 'List row', size: '53px', verdict: 'pass', status: 'Meets 44pt' },
  { control: 'Search field', size: '48px', verdict: 'pass', status: 'Meets 44pt' },
  { control: 'OTP cell', size: '64×64', verdict: 'pass', status: 'Meets 44pt' },
  { control: 'Tab bar item', size: '20px icon + 10px label', verdict: 'warn', status: 'Item is tall enough; label is too small' },
];

function Ratio({ token }: { token: string }) {
  const ratio = contrast(colorNamed(token).value, surface);
  const [verdict, text]: [Verdict, string] = ratio >= 4.5 ? ['pass', 'AA · any text'] : ratio >= 3 ? ['warn', 'Large or bold only'] : ['fail', 'Not for text'];
  return <><b className="mono">{ratio.toFixed(2)}</b> <VerdictTag verdict={verdict}>{text}</VerdictTag></>;
}

export default function AccessibilityPage() {
  return (
    <>
      <PageHead title="Accessibility">MyCredo checked against Apple’s Human Interface Guidelines: contrast, touch targets, text size, colour and motion. Ratios are computed from the tokens.</PageHead>
      <div className="card hig" style={{ marginTop: 24 }}>
        <div className="hh">
          <b>Why this matters</b>
          <a href={`${HIG_URL}accessibility`} target="_blank" rel="noopener noreferrer">HIG · Accessibility ↗</a>
        </div>
        <ul>
          <li>An accessible interface is intuitive, perceivable and adaptable: it never relies on one sense or one signal.</li>
          <li>People use banking apps in sunlight, at night, with large text, VoiceOver and one hand. Every rule below exists for one of those moments.</li>
        </ul>
      </div>

      <h2>Contrast</h2>
      <p className="lead">HIG uses WCAG AA: 4.5:1 for text up to 17pt, 3:1 for 18pt and larger or bold text. Measured on <code>bg-additional</code>, the card surface.</p>
      <div className="card tbl">
        <table>
          <thead><tr><th>Token</th><th>Contrast</th></tr></thead>
          <tbody>
            {textColors.map(([token, use]) => (
              <tr key={token}>
                <td><span className="sqd" style={{ background: `var(--${token})` }} /><span className="mono">{token}</span><div className="m">{use}</div></td>
                <td><Ratio token={token} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 12 }}>
        <Rules items={[
          'Use a darker step of positive, notice and informative for text; the 500 steps are for icons and fills next to text.',
          'White on the orange end of the gradient is about 3:1: keep button labels 16px bold, never regular small text.',
        ]} />
      </div>

      <h2>Touch targets</h2>
      <p className="lead">The iOS default is 44×44pt (28pt is the absolute minimum). Leave about 12pt between controls with a shape and 24pt around those without.</p>
      <div className="card tbl">
        <table>
          <thead><tr><th>Control</th><th>Size</th><th>Status</th></tr></thead>
          <tbody>
            {targets.map(target => (
              <tr key={target.control}><td>{target.control}</td><td className="mono">{target.size}</td><td><VerdictTag verdict={target.verdict}>{target.status}</VerdictTag></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Text size</h2>
      <p className="lead">iOS default text is 17pt and the minimum is 11pt. Thin weights need larger sizes.</p>
      <Rules items={[
        <><code>subtitle-4</code> is 10px, below 11pt. Raise it to 11px.</>,
        <><code>body-4</code> is 10px, below 11pt. Raise it to 11px.</>,
        <><code>overline-3</code> is 10px, below 11pt. Use overline-2 (12px) or raise it to 11px.</>,
        'The tab bar label is 10px: raise it to 11px.',
        'Support Dynamic Type: let rows grow, stack side-by-side text at large sizes, and keep amounts and names untruncated.',
        'Inter covers Latin; iOS ships SF Georgian, a system face with Dynamic Type for Mkhedruli.',
      ]} />

      <h2>Colour is never the only signal</h2>
      <Rules items={[
        'Income and spending: keep the + and − signs, not green and black alone.',
        'Alerts and status badges: every tone keeps its icon and text label.',
        'Red and green, blue and orange are hard pairs for colour-blind people; Credo’s blue-to-orange brand gradient should never carry meaning by itself.',
      ]} />

      <h2>Motion and time</h2>
      <Rules items={[
        'Respect Reduce Motion: replace slides and zooms with fades, and avoid bouncy springs.',
        'Don’t auto-dismiss banners that carry information people need; let them close it.',
        'Never make people wait for an animation before they can act.',
      ]} />

      <h2>VoiceOver</h2>
      <Rules items={[
        'Every icon-only button needs a spoken label (“დახურვა”, “ბარათის დამატება”).',
        'Read amounts as one value with currency, and masked card numbers by their last four digits.',
        'Offer a visible button for every swipe action.',
      ]} />
    </>
  );
}
