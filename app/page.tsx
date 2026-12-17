import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { colors, components, groups, hrefOf, orderedComponents, titleOf, typography } from '@/content';
import { Glyph } from '@/site/Glyph';
import { Icon, iconNames } from '@/system';

const categories: Record<string, { text: string; wide?: boolean; art: ReactNode }> = {
  Actions: {
    text: 'Buttons, icon buttons and chips.',
    wide: true,
    art: <div className="k"><span className="pill g" /><span className="pill" /><span className="pill" style={{ width: 64, background: 'none', borderStyle: 'dashed' }} /></div>,
  },
  Inputs: { text: 'Fields, OTP, amount entry and search.', art: <div className="fld"><i className="on" /><i /></div> },
  Selection: {
    text: 'Toggles, tabs, accordions and choice cards.',
    art: <div className="k" style={{ gap: 14 }}><span className="sw on" /><span className="cb on" /><span className="rd on" /><span className="sw" /></div>,
  },
  Feedback: {
    text: 'Badges, alerts, results and progress.',
    art: (
      <div className="k" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
        {['positive', 'notice', 'negative'].map(tone => <span key={tone} className="bdg" style={{ '--d': `var(--${tone}-500)` } as CSSProperties} />)}
      </div>
    ),
  },
  Navigation: { text: 'Top bars and the bottom tab bar.', art: <div className="nb"><i className="on" /><i /><i /><i /><i /></div> },
  'Lists & data': { text: 'Rows, transactions, contacts and summaries.', art: <div className="ls"><i /><i /><i /></div> },
  'Banking blocks': {
    text: 'Accounts, loans and home-screen widgets.',
    wide: true,
    art: (
      <div className="k" style={{ gap: 12 }}>
        <div className="bk"><i /><b /><s /></div>
        <div className="bk" style={{ width: 140, opacity: 0.6 }}><i /><b style={{ width: 70 }} /><s style={{ width: 90 }} /></div>
      </div>
    ),
  },
};

const foundations: { href: string; title: string; text: string; art: ReactNode }[] = [
  {
    href: '/colors/',
    title: 'Colors',
    text: 'Blue and orange ramps, surface roles',
    art: (
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(2,12px)', gap: 4 }}>
        {['secondary', 'primary', 'positive', 'notice'].map(ramp => <i key={ramp} style={{ width: 12, height: 12, borderRadius: 4, background: `var(--${ramp}-500)` }} />)}
      </span>
    ),
  },
  { href: '/gradients/', title: 'Gradients', text: 'Brand surfaces and primary buttons', art: <i style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--gradient-1)' }} /> },
  { href: '/typography/', title: 'Typography', text: 'Inter', art: <span style={{ font: '600 19px var(--ui)', letterSpacing: '-.02em' }}>Aa</span> },
  { href: '/spacing/', title: 'Spacing', text: '4px steps, 24px screen margins', art: <Glyph name="space" size={22} /> },
  { href: '/radius/', title: 'Radius & elevation', text: '16 for surfaces, pills for controls', art: <Glyph name="radius" size={22} /> },
  { href: '/icons/', title: 'Icons', text: 'Filled set at 24, 20, 16 and 12', art: <Icon name="credo-logo" size={24} /> },
];

const startWith = ['Button', 'TextField', 'ListRow', 'PageHeader', 'AmountInput'].map(name => components.find(component => component.name === name)!);
const shorten = (text: string) => (text.length > 90 ? `${text.slice(0, 90)}…` : text);
/** Components plus Icon, which is documented under Foundations. */
const componentCount = components.length;

export default function OverviewPage() {
  return (
    <>
      <div className="hero">
        <span className="eyebrow">MyCredo · mobile banking</span>
        <h1>One system for<br /><em>every MyCredo screen</em></h1>
        <p className="sub">Tokens, text styles and {componentCount} components taken from the MyCredo Figma library, with live previews.</p>
      </div>
      <div className="stats">
        <div><b>{componentCount}</b><span>Components</span></div>
        <div><b>{typography.length}</b><span>Text styles</span></div>
        <div><b>{colors.filter(color => !color.name.startsWith('p-')).length}</b><span>Colour roles</span></div>
        <div><b>{iconNames.length}</b><span>Icons in code</span></div>
      </div>

      <h2>Components by category</h2>
      <p className="lead">Pick a category to open its first component.</p>
      <div className="cats">
        {groups.map(group => {
          const items = orderedComponents.filter(component => component.group === group);
          const { text, wide, art } = categories[group];
          return (
            <Link key={group} className={wide ? 'card cat w2' : 'card cat'} href={hrefOf(items[0].name)}>
              <div className="ill">{art}</div>
              <div className="meta">
                <div><b>{group}</b><i>{items.length}</i></div>
                <p>{text}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <h2>Foundations</h2>
      <div className="found">
        {foundations.map(page => (
          <Link key={page.href} className="card fnd" href={page.href}>
            <span className="sw">{page.art}</span>
            <div><b>{page.title}</b><span>{page.text}</span></div>
          </Link>
        ))}
      </div>

      <h2>Start with these</h2>
      <p className="lead">The components most screens are built from.</p>
      <div className="card recent">
        {startWith.map(component => (
          <Link key={component.name} className="r" href={hrefOf(component.name)}>
            <span className="d">{component.group}</span>
            <span><b style={{ fontWeight: 600 }}>{titleOf(component.name)}</b> <span style={{ color: 'var(--muted)' }}>— {shorten(component.summary)}</span></span>
            <Glyph name="chev" size={12} />
          </Link>
        ))}
      </div>
    </>
  );
}
