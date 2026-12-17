'use client';

import { useState } from 'react';
import { typography } from '@/content';

const samples = { ka: 'გადარიცხვა ერთ შეხებაში', en: 'Your transfer arrives today' };
const px = (value: string) => parseInt(value, 10);

export function TypeSpecimen() {
  const [own, setOwn] = useState('');
  const [script, setScript] = useState<keyof typeof samples>('ka');
  return (
    <div className="card specimen">
      <div className="ctl">
        <input placeholder="Type your own sample" aria-label="Sample text" value={own} onChange={event => setOwn(event.target.value)} />
        <div className="seg" role="group" aria-label="Script">
          <button aria-pressed={script === 'ka'} onClick={() => setScript('ka')}>ქართ.</button>
          <button aria-pressed={script === 'en'} onClick={() => setScript('en')}>Latin</button>
        </div>
      </div>
      {typography.map((style, index) => (
        <div key={style.name}>
          {typography[index - 1]?.group !== style.group && <div className="tgh">{style.group}</div>}
          <div className="ts" data-copy={style.name} title={style.usage || ''}>
            <div className="ex" style={{ fontFamily: 'var(--font-sans)', fontSize: style.fontSize, lineHeight: style.lineHeight, fontWeight: style.fontWeight, letterSpacing: style.letterSpacing }}>
              {own || samples[script]}
            </div>
            <div className="sp">
              <b>{style.name}</b>
              <span>{px(style.fontSize)}/{px(style.lineHeight)} · {style.fontWeight}</span>
              {px(style.fontSize) < 11 && <em className="vd fail">× Below 11pt</em>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
