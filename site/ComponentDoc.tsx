'use client';

import Link from 'next/link';
import { useState, type ComponentType } from 'react';
import { HIG_URL, hig, hrefOf, orderedComponents, titleOf, type ComponentEntry } from '@/content';
import { demos } from '@/demos';
import { PlanNote } from './PlanNote';
import { Prose } from './Prose';
import { VerdictTag } from './VerdictTag';

type Tab = 'preview' | 'props' | 'code';
const tabs: [Tab, string][] = [['preview', 'Preview'], ['props', 'Props'], ['code', 'Code']];
const verdictWord = { pass: 'Meets', warn: 'Check', fail: 'Fix' } as const;

export function Preview({ demo: Demo }: { demo?: ComponentType }) {
  const [width, setWidth] = useState<'phone' | 'fill'>('fill');
  return (
    <div className="card stagebox">
      <div className="tb">
        <span className="lbl">Live preview</span>
        <div className="seg" role="group" aria-label="Width">
          <button aria-pressed={width === 'phone'} onClick={() => setWidth('phone')}>390</button>
          <button aria-pressed={width === 'fill'} onClick={() => setWidth('fill')}>Fill</button>
        </div>
      </div>
      {/* Credo has no dark mode, so this stays light when the site is dark. */}
      <div className={width === 'phone' ? 'pv demo phone' : 'pv demo'} data-theme="light">
        <div>{Demo ? <Demo /> : null}</div>
      </div>
    </div>
  );
}

function Overview({ component }: { component: ComponentEntry }) {
  const rules = component.guidelines;
  const proposed = rules.filter(rule => rule.from === 'proposed').length;
  const reference = hig[component.name];
  return (
    <>
      <Preview key={component.name} demo={demos[component.name]} />
      {rules.length > 0 && (
        <>
          <h2>Guidelines</h2>
          {proposed > 0 && (
            <p className="lead">
              {proposed === rules.length ? 'All of these are' : `${proposed} of ${rules.length} ${proposed === 1 ? 'is' : 'are'}`} proposed: written while building this system, not confirmed by Credo.
            </p>
          )}
          <ul className="rules">
            {rules.map(rule => (
              <li key={rule.text}>
                <span><Prose text={rule.text} /></span>
                {rule.from === 'proposed' && <i className="vd go">Proposed</i>}
              </li>
            ))}
          </ul>
        </>
      )}
      {reference && (
        <>
          <h2>iOS reference <span className="chip">Apple HIG</span></h2>
          <p className="lead">What Apple’s Human Interface Guidelines ask of this kind of control, and how {titleOf(component.name)} measures up.</p>
          <div className="card hig">
            <div className="hh">
              <b>{reference.title}</b>
              <a href={HIG_URL + reference.slug} target="_blank" rel="noopener noreferrer">Read in HIG ↗</a>
            </div>
            <ul>{reference.asks.map(ask => <li key={ask}>{ask}</li>)}</ul>
            {reference.checks.length > 0 && (
              <div className="chk">
                {reference.checks.map(check => (
                  <div key={check.text}>
                    <VerdictTag verdict={check.verdict}>{verdictWord[check.verdict]}</VerdictTag>
                    <span>{check.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
      <h2>At a glance</h2>
      <div className="kv">
        <div><span>Category</span><b>{component.group}</b></div>
        <div><span>Props</span><b>{component.props.length || 'None'}</b></div>
        <div><span>Figma source</span><b>{(component.figma.source || 'MyCredo library').split(/[.—]/)[0].slice(0, 40)}</b></div>
      </div>
    </>
  );
}

function Props({ component }: { component: ComponentEntry }) {
  if (!component.props.length) return <p className="lead">This component takes no props.</p>;
  return (
    <div className="card tbl">
      <table>
        <thead><tr><th>Prop</th><th>Values</th></tr></thead>
        <tbody>
          {component.props.map(prop => (
            <tr key={prop.name}>
              <td className="mono"><Prose text={prop.name} /></td>
              <td>{prop.values ? <Prose text={prop.values} /> : <span style={{ color: 'var(--faint)' }}>—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Code({ name, source }: { name: string; source: string }) {
  return (
    <>
      <div className="card">
        <div className="codehead">
          {name}.tsx
          <button className="btn" data-copy={source}>Copy</button>
        </div>
        <pre className="code">{source}</pre>
      </div>
      <p className="lead" style={{ marginTop: 14 }}>
        Import components from <code>@/system</code>. Their styles come from <code>system/tokens.css</code> and <code>system/components.css</code>.
      </p>
    </>
  );
}

export function ComponentDoc({ component, source }: { component: ComponentEntry; source: string }) {
  const [tab, setTab] = useState<Tab>('preview');
  const index = orderedComponents.findIndex(item => item.name === component.name);
  const previous = orderedComponents[index - 1];
  const next = orderedComponents[index + 1];
  return (
    <>
      <div className="chead">
        <div>
          <span className="eyebrow">{component.group}</span>
          <h1>{titleOf(component.name)}</h1>
          <p className="sub"><Prose text={component.summary} /></p>
        </div>
        <div className="acts">
          <button className="btn" data-copy={`import { ${component.name} } from '@/system';`}>Copy import</button>
        </div>
      </div>
      <PlanNote name={component.name} />
      <div className="ptabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {label}
            {id === 'props' && <span className="n">{component.props.length}</span>}
          </button>
        ))}
      </div>
      {tab === 'preview' && <Overview component={component} />}
      {tab === 'props' && <Props component={component} />}
      {tab === 'code' && <Code name={component.name} source={source} />}
      <nav className="pager">
        {previous ? <Link href={hrefOf(previous.name)}>← Previous<b>{titleOf(previous.name)}</b></Link> : <span />}
        {next && <Link href={hrefOf(next.name)}>Next →<b>{titleOf(next.name)}</b></Link>}
      </nav>
    </>
  );
}
