'use client';

import { useEffect, useRef, useState } from 'react';
import type { Flow, ScreenProps } from '@/prototypes/types';
import { Phone } from './Phone';

type Props<State> = { flow: Flow<State>; id: string; tall?: boolean; goingBack?: boolean } & ScreenProps<State>;

const SHEET_EXIT = 220;

/** One screen of a flow in a phone, with its sheet on top if it has one. */
export function Stage<State>({ flow, id, tall, goingBack, ...props }: Props<State>) {
  const current = flow.screens.find(screen => screen.id === id)!;
  const base = current.over ? flow.screens.find(screen => screen.id === current.over)! : current;
  const sheet = current.over ? current : null;

  // A closing sheet stays for its exit while the screen underneath is the same.
  const last = useRef({ sheet, base });
  const [leaving, setLeaving] = useState<typeof sheet>(null);
  useEffect(() => {
    const before = last.current;
    last.current = { sheet, base };
    if (!before.sheet || sheet || before.base !== base) { setLeaving(null); return; }
    setLeaving(before.sheet);
    const timer = setTimeout(() => setLeaving(null), SHEET_EXIT);
    return () => clearTimeout(timer);
  }, [sheet, base]);

  const Base = base.screen;
  const shown = sheet ?? leaving;
  const Top = shown?.screen;
  return (
    <Phone bare={tall} tall={tall && !current.over} dark={base.dark} className={shown ? 'has-sheet' : ''}>
      <div key={base.id} className={goingBack ? 'ph-screen is-back' : 'ph-screen'} inert={Boolean(sheet)}><Base {...props} /></div>
      {Top ? <div className={sheet ? 'ph-over' : 'ph-over is-leaving'}><Top {...props} /></div> : null}
    </Phone>
  );
}
