'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import '@/prototypes/prototypes.css';
import { hrefOf, titleOf } from '@/content';
import { flowBySlug } from '@/prototypes';
import { Glyph } from '../Glyph';
import { Stage } from './Stage';

/** What each screen's file imports: design system components, and the parts only prototypes have. */
export type Uses = Record<string, { system: string[]; parts: string[] }>;
type State = Record<string, unknown>;

/** Pieces without a component page of their own. */
const elsewhere: Record<string, string> = { StatusScreen: '/templates/status-screen/', Icon: '/icons/', TextLink: '/components/button/', HomeHeader: '/components/recipes/#home', News: '/components/recipes/#home' };

export function FlowPlayer({ slug, uses, figma, head }: { head: ReactNode; slug: string; uses: Uses; figma: Record<string, string> }) {
  const flow = flowBySlug(slug)!;
  const [state, setState] = useState<State>(flow.initial);
  const [trail, setTrail] = useState([flow.screens[0].id]);
  const [goingBack, setGoingBack] = useState(false);
  const id = trail[trail.length - 1];
  const index = flow.screens.findIndex(screen => screen.id === id);
  const screen = flow.screens[index];

  const set = (patch: State) => setState(previous => ({ ...previous, ...patch }));
  const go = (next: string) => {
    setGoingBack(trail.includes(next));
    // Returning to a screen drops everything after it.
    setTrail(trail.includes(next) ? trail.slice(0, trail.indexOf(next) + 1) : [...trail, next]);
  };
  const back = () => {
    if (trail.length < 2) return;
    setGoingBack(true);
    setTrail(trail.slice(0, -1));
  };
  /** Opens a screen directly, with what would be filled in by then. */
  const open = (next: number) => {
    setGoingBack(next < index);
    setState({ ...flow.initial, ...flow.screens[next].state });
    setTrail(flow.screens.slice(0, next + 1).filter(item => !item.over || item.id === flow.screens[next].id).map(item => item.id));
  };

  return (
    <>
      <div className="fp">
        <div className="fp-head">{head}</div>
        <Stage flow={flow} id={id} goingBack={goingBack} state={state} set={set} go={go} back={back} live />
        <div className="fp-side">
          <div className="fp-nav">
            <button className="icob" onClick={() => open(index - 1)} disabled={index === 0} aria-label="Previous screen"><Glyph name="chev" size={14} /></button>
            <span>{index + 1} / {flow.screens.length}</span>
            <button className="icob" onClick={() => open(index + 1)} disabled={index === flow.screens.length - 1} aria-label="Next screen"><Glyph name="chev" size={14} /></button>
            <button className="btn" onClick={() => open(0)}>Start over</button>
          </div>
          <h2>{screen.title}</h2>
          <p className="lead">{screen.hint ?? 'Tap through the phone, or pick a screen below.'} <a href={figma[id]} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a></p>
          <h3>From the design system</h3>
          <div className="fp-tags">
            {uses[screen.file].system.map(name => <Link key={name} className="chip" href={elsewhere[name] ?? hrefOf(name)}>{titleOf(name)}</Link>)}
          </div>
          {uses[screen.file].parts.length > 0 && (
            <>
              <h3>Missing from it</h3>
              <div className="fp-tags">{uses[screen.file].parts.map(name => <span key={name} className="vd warn">{titleOf(name)}</span>)}</div>
            </>
          )}
        </div>
      </div>

      <h2>All screens <span className="n">{flow.screens.length}</span></h2>
      <p className="lead">The same screens side by side, at full height. Click one to open it above.</p>
      <div className="fp-board">
        {flow.screens.map((item, position) => (
          <figure key={item.id} className={position === index ? 'is-on' : undefined}>
            <div className="fp-mini" inert>
              <Stage flow={flow} id={item.id} tall state={{ ...flow.initial, ...item.state }} set={() => {}} go={() => {}} back={() => {}} live={false} />
            </div>
            <figcaption><button onClick={() => { open(position); scrollTo({ top: 0, behavior: 'smooth' }); }}>{position + 1}. {item.title}</button></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
