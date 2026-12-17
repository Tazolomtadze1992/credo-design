'use client';

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from 'react';
import { Button } from '@/system';
import type { Customer, Template } from '../data';
import { money } from '../format';
import { Art, Icon, Line, Money } from '../ui';
import { ENTER, OUT, RESIZE } from './motion';
import './move-money.css';

const FACES = 2; // people on the first step; the rest are under სხვა
const BUSY = 650; // ms the button works before the payment is shown as made
const UNDO = 5000; // ms it can still be taken back

type Kind = Template['kind'];
/** The first step: the categories alone, where paying someone is one of them, or two people above them. */
export type MoveStart = 'categories' | 'people';
/** Where the card is: who or what, the saved ones of a kind, or how much. */
type Step = { at: 'start' } | { at: 'saved'; kind: Kind } | { at: 'pay'; id: string; from: Kind | null };

const verb: Record<Kind, string> = { person: 'გადარიცხვა', bill: 'გადახდა', phone: 'შევსება' };
const made: Record<Kind, string> = { person: 'გაიგზავნა', bill: 'გადახდილია', phone: 'შეივსო' };
const lists: Record<Kind, { title: string; add: string }> = {
  person: { title: 'მიმღებები', add: 'ახალი მიმღები' },
  bill: { title: 'კომუნალური გადახდები', add: 'ახალი გადახდა' },
  phone: { title: 'მობილურის შევსება', add: 'ახალი ნომერი' },
};

/** What was typed, kept as digits and one comma: 1200,5 */
function tidy(text: string) {
  const [whole = '', ...rest] = text.replace(/[^\d,.]/g, '').replace(/\./g, ',').split(',');
  const head = whole.replace(/^0+(?=\d)/, '').slice(0, 6);
  return rest.length ? `${head || '0'},${rest.join('').slice(0, 2)}` : head;
}
/** The same, as it is shown: 1 200,5 */
function grouped(raw: string) {
  const [whole, cents] = raw.split(',');
  return whole.replace(/\B(?=(\d{3})+$)/g, ' ') + (cents === undefined ? '' : `,${cents}`);
}
/** Under a face there is room for the first name only. The whole name is the button's label. */
const firstName = (name: string) => name.replace(/\s+\S\.$/, '');

/** A person's photo, a company's logo, or a round mark: the phone, or the first letter of the name. */
function Picture({ entry, size }: { entry: Template; size: number }) {
  if (entry.photo) return <Art size={size} {...(entry.kind === 'person' ? { photo: entry.photo } : { logo: { src: entry.photo } })} />;
  return <span className="rd-move-mark" style={{ width: size, height: size }} aria-hidden="true">{entry.kind === 'phone' ? <Icon name="phone" size={20} /> : entry.name[0]}</span>;
}

type Way = 'in' | 'out';
/* The old step goes while the new one comes, both the same way: on is to the left, back is to the right. The card is never empty between them. */
const slide = {
  before: (way: Way) => ({ opacity: 0, x: way === 'in' ? 16 : -16 }),
  here: { opacity: 1, x: 0, transition: { duration: ENTER, ease: OUT } },
  after: (way: Way) => ({ opacity: 0, x: way === 'in' ? -12 : 12, transition: { duration: 0.11, ease: OUT } }),
};
/** Less motion: one fades into the other. */
const swap = {
  before: { opacity: 0 },
  here: { opacity: 1, transition: { duration: 0.1 } },
  after: { opacity: 0, transition: { duration: 0.1 } },
};

/** One step of the card. On its way out it lies over the new one and gives it the card's height. */
function Screen({ way, children }: { way: Way; children: ReactNode }) {
  const still = useReducedMotion();
  const here = useIsPresent();
  return <motion.div className="rd-move-step" inert={!here} custom={way} variants={still ? swap : slide} initial="before" animate="here" exit="after">{children}</motion.div>;
}

/** Two steps in one card. First who or what: nobody is picked and nothing can be sent. Then how much, from which account, and the one filled button. */
export function MoveMoney({ customer, hidden = false, start = 'categories' }: { customer: Customer; hidden?: boolean; start?: MoveStart }) {
  const [step, setStep] = useState<Step>({ at: 'start' });
  const [way, setWay] = useState<Way>('in');
  const card = useRef<HTMLElement>(null);
  /** The height the card had, and what takes the focus, when the step changes. */
  const left = useRef<{ height: number; focus: string } | null>(null);
  const go = (next: Step, to: Way, focus: string) => {
    left.current = { height: card.current!.offsetHeight, focus };
    setWay(to);
    setStep(next);
  };
  useLayoutEffect(() => {
    const element = card.current!;
    if (!left.current) return;
    const { height, focus } = left.current;
    left.current = null;
    element.querySelector<HTMLElement>(`.rd-move-step:not([inert]) [data-key="${focus}"]`)?.focus({ preventScroll: true });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate([{ height: `${height}px`, overflow: 'clip' }, { height: `${element.offsetHeight}px`, overflow: 'clip' }], { duration: RESIZE * 1000, easing: `cubic-bezier(${OUT})` });
  }, [step]);

  /* The photos are loaded before their step is opened, so no face comes in empty. */
  useEffect(() => {
    for (const entry of customer.templates) if (entry.photo) new Image().src = entry.photo;
  }, [customer]);

  const people = customer.templates.filter(entry => entry.kind === 'person');
  const pay = (entry: Template, from: Kind | null) => go({ at: 'pay', id: entry.id, from }, 'in', 'amount');
  const picked = step.at === 'pay' ? customer.templates.find(entry => entry.id === step.id) : undefined;

  return (
    <section ref={card} className="rd-move" aria-label="ფულის გადარიცხვა">
      <AnimatePresence initial={false} custom={way}>
        <Screen key={step.at === 'pay' ? step.id : step.at === 'saved' ? step.kind : 'start'} way={way}>
          {step.at === 'start' ? (
            <>
              {start === 'people' ? <ul className="rd-move-faces" aria-label="მიმღებები">
                {people.slice(0, FACES).map(entry => (
                  <li key={entry.id}>
                    <button type="button" data-key={entry.id} className="rd-move-face" aria-label={entry.name} title={entry.name} onClick={() => pay(entry, null)}>
                      <Picture entry={entry} size={44} /><span aria-hidden="true">{firstName(entry.name)}</span>
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" data-key="person" className="rd-move-face" aria-label="სხვა მიმღები" onClick={() => go({ at: 'saved', kind: 'person' }, 'in', 'back')}>
                    <span className="rd-move-mark" style={{ width: 44, height: 44 }}><Line name="plus" /></span><span aria-hidden="true">სხვა</span>
                  </button>
                </li>
              </ul> : null}
              <ul className="rd-move-rows">
                {start === 'categories' ? <li><button type="button" data-key="person" onClick={() => go({ at: 'saved', kind: 'person' }, 'in', 'back')}><span className="rd-move-small"><Icon name="person" size={15} /></span><span>სხვის ანგარიშზე</span><Line name="right" size={16} /></button></li> : null}
                <li><button type="button"><Icon name="operations" size={20} /><span>საკუთარ ანგარიშებს შორის</span><Line name="right" size={16} /></button></li>
                <li><button type="button" data-key="phone" onClick={() => go({ at: 'saved', kind: 'phone' }, 'in', 'back')}><Icon name="phone" size={20} /><span>{lists.phone.title}</span><Line name="right" size={16} /></button></li>
                <li><button type="button" data-key="bill" onClick={() => go({ at: 'saved', kind: 'bill' }, 'in', 'back')}><Icon name="utilities" size={20} /><span>{lists.bill.title}</span><Line name="right" size={16} /></button></li>
                <li><button type="button"><Icon name="rates" size={20} /><span>ვალუტის გაცვლა</span><Line name="right" size={16} /></button></li>
              </ul>
            </>
          ) : step.at === 'saved' ? (
            <>
              <div className="rd-move-head">
                <button type="button" data-key="back" className="rd-move-back" aria-label="უკან" onClick={() => go({ at: 'start' }, 'out', step.kind)}><Line name="left" /></button>
                <h3>{lists[step.kind].title}</h3>
              </div>
              <ul className="rd-move-rows rd-move-rows--saved">
                {customer.templates.filter(entry => entry.kind === step.kind).map(entry => (
                  <li key={entry.id}><button type="button" data-key={entry.id} onClick={() => pay(entry, step.kind)}><Picture entry={entry} size={36} /><span>{entry.name}</span><Line name="right" size={16} /></button></li>
                ))}
                <li><button type="button"><span className="rd-move-mark" style={{ width: 36, height: 36 }}><Line name="plus" /></span><span>{lists[step.kind].add}</span><Line name="right" size={16} /></button></li>
              </ul>
            </>
          ) : picked ? (
            <Pay entry={picked} account={customer.accounts[0]} hidden={hidden}
              onBack={() => go(step.from ? { at: 'saved', kind: step.from } : { at: 'start' }, 'out', picked.id)}
              onMade={() => go({ at: 'start' }, 'out', card.current?.contains(document.activeElement) ? step.from ?? picked.id : '')} />
          ) : null}
        </Screen>
      </AnimatePresence>
    </section>
  );
}

/** How much, from which account, and the button. Once sent, the button's place says so and can take it back. */
function Pay({ entry, account, hidden, onBack, onMade }: { entry: Template; account: Customer['accounts'][number]; hidden: boolean; onBack: () => void; onMade: () => void }) {
  const available = account.balances[0].amount;
  /** It starts with what was sent last time, when the account has that much. */
  const [amount, setAmount] = useState(entry.last <= available ? String(entry.last).replace('.', ',') : '');
  const [state, setState] = useState<'no' | 'busy' | 'yes'>('no');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => stop, []);

  const value = Number(amount.replace(',', '.')) || 0;
  const short = value > available;
  const shown = grouped(amount);

  const from = useId();
  const field = useRef<HTMLInputElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  /** How many digits and commas sit before the caret, so it stays put when the spaces between thousands move. */
  const caret = useRef<number | null>(null);
  useLayoutEffect(() => {
    const input = field.current;
    if (caret.current === null || !input || document.activeElement !== input) return;
    let at = 0;
    for (let seen = 0; at < shown.length && seen < caret.current; at++) if (/[\d,]/.test(shown[at])) seen++;
    input.setSelectionRange(at, at);
    caret.current = null;
  }, [shown]);

  const type = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    caret.current = tidy(input.value.slice(0, input.selectionStart ?? input.value.length)).length;
    setAmount(tidy(input.value));
  };
  const send = () => {
    if (state !== 'no') return;
    // With nothing to send, or too much, the button is quiet and leads to the amount.
    if (!value || short) { field.current?.focus(); return; }
    const inside = field.current?.closest('form')?.contains(document.activeElement);
    setState('busy');
    timers.current = [
      setTimeout(() => { setState('yes'); if (inside) requestAnimationFrame(() => undo.current?.focus({ preventScroll: true })); }, BUSY),
      setTimeout(onMade, BUSY + UNDO),
    ];
  };
  const takeBack = () => { stop(); setState('no'); requestAnimationFrame(() => field.current?.focus({ preventScroll: true })); };

  return (
    <form className="rd-move-pay" data-state={state} data-ready={(value > 0 && !short) || undefined} data-short={short || undefined} onSubmit={event => { event.preventDefault(); send(); }}>
      <div className="rd-move-head">
        <button type="button" data-key="back" className="rd-move-back" aria-label="უკან" disabled={state === 'busy'} onClick={onBack}><Line name="left" /></button>
        <Picture entry={entry} size={36} />
        <h3>{entry.name}</h3>
      </div>

      <label className="rd-move-amount" data-empty={!amount || undefined} inert={state !== 'no'}>
        <span className="rd-move-say">თანხა</span>
        <span className="rd-move-digits">
          <i aria-hidden="true">{shown || '0'}</i>
          <input ref={field} data-key="amount" inputMode="decimal" autoComplete="off" placeholder="0" value={shown} aria-invalid={short || undefined} aria-describedby={from} onChange={type}
            onFocus={event => { const end = event.target.value.length; event.target.setSelectionRange(end, end); }}
            onKeyDown={event => { if (event.key !== 'Escape') event.stopPropagation(); }} />
        </span>
        <b>₾</b>
      </label>
      <p id={from} className="rd-move-from" aria-live="polite">
        <span>{account.name} ••&nbsp;{account.tail}</span>
        <span data-short={short || undefined}>{short ? 'ანგარიშზეა ' : null}<Money amount={available} hidden={hidden} /></span>
      </p>

      <div className="rd-move-end">
        {/* It keeps its spinner while it fades, so its word doesn't come back for a moment. */}
        <Button type="submit" busy={state !== 'no'}>{verb[entry.kind]}</Button>
        <div className="rd-move-done" role="status">
          {/* Always there, so it can fade out too. What is read aloud comes only when it has happened. */}
          <span className="rd-move-tick" aria-hidden="true"><Line name="check" size={16} /></span>
          <span aria-hidden="true">{made[entry.kind]}</span>
          <span className="rd-move-say">{state === 'yes' ? `${made[entry.kind]}: ${money(value, 'GEL', { cents: value % 1 !== 0 })}, ${entry.name}` : null}</span>
        </div>
        <button ref={undo} type="button" className="rd-move-undo" tabIndex={state === 'yes' ? 0 : -1} aria-hidden={state !== 'yes'} onClick={takeBack}>
          გაუქმება
          <svg key={state} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /><circle cx="8" cy="8" r="6" pathLength="1" style={{ animationDuration: `${UNDO}ms` }} /></svg>
        </button>
      </div>
    </form>
  );
}
