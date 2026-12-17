import type { Metadata } from 'next';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Changelog' };

const releases = [
  {
    date: '17 Dec 2026',
    title: 'No dark mode',
    changes: ['The Credo app has no dark mode, so its colours and components have one set of values. 84 dark values are gone. This site keeps its own dark theme, and the dashboard prototypes keep theirs.', 'All 135 primitives are on the Colors page. They match the Figma variables.'],
  },
  {
    date: '17 Dec 2026',
    title: 'A redesign of the dashboard',
    changes: ['Desk: a proposal for the main page of the web bank, under Prototypes, with live controls. It is what is left of five directions. Its colours, glass containers, white pill buttons and menu now follow Wealthsimple’s web app. News is a deck of calm, dark cards: the front one swings out and goes to the back.', 'Georgian text is drawn in SF Georgian where the device has it, not Helvetica, so medium and semibold labels have their real weight.', 'Foundations and Components are open in the sidebar by default.'],
  },
  {
    date: '17 Dec 2026',
    title: 'A quieter site',
    changes: ['The site around the system is white, grey and black in light and dark. Colour is left for pictures of the parts, charts and ticked boxes. Small grey text is easier to read.', 'The sidebar has Linear’s sizes, weights and spacing. Its sections open and close, and its icons are redrawn.'],
  },
  {
    date: '17 Dec 2026',
    title: 'The web dashboard',
    changes: ['The main page of mycredo.ge, rebuilt 1:1 under Prototypes with made-up data. It is the starting point for its redesign.'],
  },
  {
    date: '17 Dec 2026',
    title: 'Menu is retired',
    changes: ['The app has no dropdown menu, so Menu is gone. 35 components are left: 20 ready, 15 with something to do.'],
  },
  {
    date: '17 Dec 2026',
    title: 'Buttons in capitals',
    changes: ['Filled buttons are in capitals, Georgian ones too, as on the real screens. Text links stay in normal letters.'],
  },
  {
    date: '17 Dec 2026',
    title: 'Two real flows and a template',
    changes: [
      'Auto loan and international transfer, rebuilt from Figma as prototypes you can tap through. They use the 36.',
      'Status screen is a template: success, error, info and warning, with one or two buttons and optional details.',
      '43 more icons from Figma. Icon disc has a quiet tint for list rows. Account card shows its number last.',
    ],
  },
  {
    date: '17 Dec 2026',
    title: 'The 36 are built',
    changes: [
      '14 components merged into others as props, 6 became recipes, Tooltip is retired. Old page addresses redirect to the new ones.',
      'New names: Text field, Code input, Search field, Account field, Chip, Select card, Segmented control, Menu, Message, Result mark, Page header, List row, Icon disc, Transaction row, Key-value rows, Option card, Quick action, Tile, Card, Upload slot.',
      'One set of tones everywhere: success, warning, error, info. Every onChange gives the new value.',
      'New states: a busy button, pressed looks, disabled code and amount fields, an upload error, pending and failed transactions. Menu rows are 44px.',
      '21 are ready. 15 still have something left: All components lists it.',
    ],
  },
  {
    date: '17 Dec 2026',
    title: 'Fixes that change no looks',
    changes: [
      'One-time code: a pasted or autofilled code fills every cell.',
      'Amount: one dot and two decimals. A typed comma becomes the dot, and pasted thousands are read correctly.',
      'Controls smaller than 44px take taps up to 44px. Rows in a dropdown reach 40px, because they sit close together.',
      'Helper and error text is tied to its field for screen readers. Spoken labels are in Georgian and can be changed.',
    ],
  },
  { date: '17 Dec 2026', title: '57 components become 36', changes: ['Decided what stays: 36 stay, 14 merge into another, 6 become recipes, 1 is retired.', 'Every component page says what happens to it. Nothing has been merged or removed yet.'] },
  { date: '17 Dec 2026', title: 'Inter and research', changes: ['Inter replaces Helvetica Neue and Noto Sans Georgian. It has no Georgian letters, so the device’s own font draws Mkhedruli.', 'The research library from credo-motion: seven sources and 388 findings.'] },
  { date: '6 Dec 2026', title: 'Next.js site', changes: ['The documentation moves to Next.js: one page per section, static export on GitHub Pages.'] },
  { date: '6 Dec 2026', title: 'Apple HIG review', changes: ['Accessibility and Writing pages; an iOS reference on component pages; text-safe ramp steps and sub-11pt text flagged.'] },
  { date: '6 Dec 2026', title: 'Documentation site', changes: ['Foundations, component pages with live previews in both themes, guidelines, props and code.'] },
  { date: '29 Nov 2026', title: 'All components', changes: ['44 more components from the Figma file: navigation, tabs, search, dropdown and filters, tooltip, alert, result, lists and the banking blocks.'] },
  {
    date: '29 Nov 2026',
    title: 'First sync from Figma',
    changes: [
      'Theme colours (light and dark), primitives, 19 text styles, spacing, radius, shadows and gradients.',
      '14 core components: button, inputs, OTP, amount, checkbox, radio, switch, badges and feedback.',
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <PageHead eyebrow="Resources" title="Changelog">What changed in the system and when.</PageHead>
      <h2>Releases</h2>
      <div className="log">
        {releases.map(release => (
          <div key={release.title} className="e">
            <span className="d">{release.date}</span>
            <div className="card">
              <b>{release.title}</b>
              <ul>{release.changes.map(change => <li key={change}>{change}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <h2>Still only in Figma</h2>
      <p className="lead">210 of the 285 custom icons, card artwork, avatars and flags.</p>
    </>
  );
}
