'use client';

import { useState, type ReactNode } from 'react';
import { StatusScreen, type StatusScreenProps } from '@/system';
import { Phone } from './flows/Phone';

type Tone = NonNullable<StatusScreenProps['tone']>;

/** Real copy from the two flows, one example per state. */
const examples: Record<Tone, Pick<StatusScreenProps, 'title' | 'text' | 'icon'> & { label: string }> = {
  success: { label: 'Success', title: 'სესხის მოთხოვნა წარმატებით გაიგზავნა', text: 'ჩვენი თანამშრომელი უმოკლეს დროში დაგიკავშირდება' },
  error: { label: 'Error', title: 'დაფიქსირდა შეცდომა', text: 'სესხის მოთხოვნის გაგზავნისას დაფიქსირდა შეცდომა' },
  info: { label: 'Info', title: 'ტრანზაქცია მუშავდება' },
  warning: { label: 'Warning', title: 'ტრანზაქცია მუშავდება', icon: 'clock' },
};
const tones = Object.keys(examples) as Tone[];

const parts = [
  ['text', 'Text'],
  ['recipient', 'Recipient'],
  ['amount', 'Amount'],
  ['fee', 'Fee'],
  ['details', 'Details link'],
  ['second', 'Second button'],
  ['close', 'Close'],
] as const;
type Part = (typeof parts)[number][0];

function Example({ tone, shown }: { tone: Tone; shown: Set<Part> }) {
  const { title, text, icon } = examples[tone];
  const home = { label: 'მთავარზე დაბრუნება', icon: 'home-line' as const };
  return (
    <StatusScreen
      tone={tone}
      icon={icon}
      title={title}
      text={shown.has('text') ? text : undefined}
      recipient={shown.has('recipient') ? 'მიმღები: James Peters' : undefined}
      amount={shown.has('amount') ? '100.00$' : undefined}
      fee={shown.has('fee') ? 'საკომისიო: 5.00$' : undefined}
      details={shown.has('details') ? { label: 'დეტალების ნახვა' } : undefined}
      actions={shown.has('second') ? [{ label: 'დახმარება', icon: 'support' }, home] : [home]}
      onClose={shown.has('close') ? () => {} : undefined}
    />
  );
}

const money: Part[] = ['recipient', 'amount', 'fee', 'details', 'second'];

export function StatusScreenDemo({ head }: { head: ReactNode }) {
  const [tone, setTone] = useState<Tone>('warning');
  const [shown, setShown] = useState<Set<Part>>(() => new Set(money));
  const toggle = (part: Part) => setShown(previous => {
    const next = new Set(previous);
    if (!next.delete(part)) next.add(part);
    return next;
  });
  return (
    <div className="fp">
      <div className="fp-head">{head}</div>
      <Phone><div className="ph-screen"><Example tone={tone} shown={shown} /></div></Phone>
      <div className="fp-side">
        <h3>State</h3>
        <div className="seg" role="group" aria-label="State">
          {tones.map(item => <button key={item} aria-pressed={tone === item} onClick={() => setTone(item)}>{examples[item].label}</button>)}
        </div>
        <h3>Parts you can leave out</h3>
        <div className="fp-parts">
          {parts.map(([part, label]) => (
            <label key={part}>
              <input type="checkbox" checked={shown.has(part)} onChange={() => toggle(part)} />
              {label}
            </label>
          ))}
        </div>
        <p className="lead">Only the mark, the title and one button are always there.</p>
      </div>
    </div>
  );
}

/** The four states as they appear at the end of the two flows. */
export function StatusScreenStates() {
  return (
    <div className="fp-board">
      {tones.map(tone => (
        <figure key={tone}>
          <div className="fp-mini" inert><Phone bare tall><div className="ph-screen"><Example tone={tone} shown={new Set<Part>(tone === 'success' || tone === 'error' ? ['text', 'second', 'close'] : money)} /></div></Phone></div>
          <figcaption>{examples[tone].label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
