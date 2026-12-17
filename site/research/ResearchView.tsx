'use client';

import { useEffect, useState } from 'react';
import { useSegmentPill } from './useSegmentPill';

type View = 'human' | 'agent';
const KEY = 'credo-ds-research-view';

/**
 * Human or Agent, on every research page. Human shows the main findings with pictures and folds the rest; Agent
 * shows every finding in full with its id and sources. Both are in the page: `data-research-view` on <html> picks one.
 */
export function ResearchView() {
  const [view, setView] = useState<View>('human');
  useEffect(() => {
    try { if (localStorage.getItem(KEY) === 'agent') setView('agent'); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.researchView = view;
    return () => { delete document.documentElement.dataset.researchView; };
  }, [view]);
  const { barRef, pillRef, slide } = useSegmentPill(view);

  const choose = (next: View) => {
    if (next !== view) slide();
    setView(next);
    try { localStorage.setItem(KEY, next); } catch { /* private mode: keep it for this visit */ }
  };

  return (
    <div ref={barRef} className="seg rs-view" role="group" aria-label="Show for">
      <span ref={pillRef} className="rs-pill" aria-hidden="true" />
      <button type="button" aria-pressed={view === 'human'} onClick={() => choose('human')}>Human</button>
      <button type="button" aria-pressed={view === 'agent'} onClick={() => choose('agent')}>Agent</button>
    </div>
  );
}
