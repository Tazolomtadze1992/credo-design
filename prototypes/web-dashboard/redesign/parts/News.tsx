'use client';

import { animate, motion, motionValue, useReducedMotion, useTransform, type AnimationPlaybackControls, type MotionValue, type PanInfo, type Transition } from 'motion/react';
import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type CSSProperties } from 'react';
import { stories, type Story } from '../data';
import { Line } from '../ui';
import './news.css';

/* ─────────────────────────────────────────────────────────
 * NEXT, as one throw (the child platform's deck)
 *
 *  press   the front card leaves sideways, whole and on top.
 *          The others step one place forward at the same moment
 *  clear   it no longer touches the deck, so it can change layer unseen
 *          and turns back while still moving
 *  home    it slides in under the others and becomes the last one
 *
 * BACK is the same path the other way: the last card comes out from
 * under the deck and lands on top. Nothing fades and nothing is blank.
 * Every card keeps its own spring, so fast clicks redirect it in mid-air.
 * One more click than the deck can give waits for the next card to be near.
 * ───────────────────────────────────────────────────────── */

/** Past the edge of the deck before a card may change layer. */
const CLEAR = 20;
/** Where it aims: further than it goes, so it never stops out there. */
const AIM = 110;
const FLICK = 450; // px/s
const FAR = 0.22; // of the card's width

/** How far a card may still be from the pile when it is asked to leave again, so the pile is never empty. */
const NEAR = 0.4;

type Moving = {
  x: MotionValue<number>;
  z: MotionValue<number>;
  /** How far back it looks: 0 in front and in the air, 1 under the pile. */
  haze: MotionValue<number>;
  /** Above the pile, or under it. */
  over: boolean;
  run?: AnimationPlaybackControls;
  /** Starts the current leg again: pressing a card in mid-air stops it, and letting go without a drag must not leave it there. */
  resume?: () => void;
};
type Props = { peek?: number; side?: 'left' | 'right'; swap?: Transition };

export function News({ peek = 8, side = 'left', swap = { type: 'spring', visualDuration: 0.36, bounce: 0.12 } }: Props) {
  const id = useId();
  const still = useReducedMotion();
  const deck = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState(() => stories.map((_, index) => index));
  const now = useRef(order);
  const [instant, setInstant] = useState(false);
  const [cards] = useState<Moving[]>(() => stories.map((_, index) => ({ x: motionValue(0), z: motionValue(10 - index), haze: motionValue(index ? 1 : 0), over: index === 0 })));
  const thrown = useRef(50);
  const waiting = useRef<(() => void) | null>(null);
  const out = side === 'left' ? -1 : 1;

  /** Puts a card at its height in the pile, as the pile is at this moment. */
  const settle = (index: number) => cards[index].z.set(10 - now.current.indexOf(index));
  const away = (index: number) => Math.abs(cards[index].x.get()) > deck.current!.offsetWidth * NEAR;
  const dim = (index: number, to: 0 | 1, quick = false) => { animate(cards[index].haze, to, quick ? { duration: 0 } : { duration: 0.24, ease: 'easeOut' }); };
  const home = (index: number, quick: boolean, velocity = 0) => {
    const card = cards[index];
    card.resume = () => home(index, quick);
    card.run?.stop();
    card.run = animate(card.x, 0, {
      ...(quick ? { duration: 0 } : { ...swap, velocity }),
      onUpdate: () => {
        if (!waiting.current || away(now.current[1])) return;
        const next = waiting.current;
        waiting.current = null;
        next();
      },
      onComplete: () => settle(index),
    });
  };
  /** Out past the edge of the pile, over or under it by then, and straight back. */
  const trip = (index: number, over: boolean, direction: number, velocity: number) => {
    const card = cards[index];
    const clear = deck.current!.offsetWidth + CLEAR;
    card.resume = () => trip(index, over, direction, 0);
    card.run?.stop();
    card.run = animate(card.x, direction * (clear + AIM), {
      ...swap, velocity,
      onUpdate: value => {
        if (card.over === over || direction * value < clear) return;
        card.over = over;
        settle(index);
        if (!over) dim(index, 1);
        home(index, false);
      },
    });
  };

  const turn = (step: 1 | -1, quick: boolean, direction = out, velocity = 0) => {
    const before = now.current;
    if (step === -1 && before[0] === 0) return; // The first story: the back arrow is off.
    if (step === 1 && !quick && away(before[1])) {
      // The next card isn't back yet: go as soon as it is, once, however often this was pressed.
      waiting.current = () => turn(1, false, direction, velocity);
      return;
    }
    waiting.current = null;
    const after = step === 1 ? [...before.slice(1), before[0]] : [before[before.length - 1], ...before.slice(0, -1)];
    const mover = step === 1 ? before[0] : after[0];
    const card = cards[mover];
    const over = step === -1;
    now.current = after;
    setOrder(after);
    setInstant(quick);
    // The rest take their new heights, except a card that is still flying above the pile.
    for (const index of after) if (index !== mover && cards[index].z.get() <= 10) settle(index);
    cards[step === 1 ? after[0] : before[0]].over = step === 1;

    dim(after[0], 0, quick);
    if (over) dim(before[0], 1, quick);
    if (quick || card.over === over) {
      // Already on the right side of the pile: turned around in mid-air, or moved by the keyboard.
      card.over = over;
      settle(mover);
      if (!over) dim(mover, 1, quick);
      return home(mover, quick);
    }
    // Leaving the top: above everything but the cards thrown before it. Leaving the bottom: below everything.
    card.z.set(over ? 1 : (thrown.current = thrown.current > 20 ? thrown.current - 1 : 49));
    trip(mover, over, direction, velocity);
  };

  /* The keyboard was on the card that went to the back: it goes on to the one in front. */
  useLayoutEffect(() => {
    if (deck.current?.contains(document.activeElement)) deck.current.querySelector<HTMLElement>('.nw-slot:not([inert]) .nw-open')?.focus({ preventScroll: true });
  }, [order]);

  const release = (info: PanInfo) => {
    const index = now.current[0];
    const flick = Math.abs(info.velocity.x) > FLICK && Math.abs(info.offset.x) > 12;
    cards[index].over = true;
    settle(index);
    if (flick || Math.abs(info.offset.x) > deck.current!.offsetWidth * FAR) {
      turn(1, !!still, Math.sign(flick ? info.velocity.x : info.offset.x), info.velocity.x);
      // Made to wait for the next card: come back meanwhile.
      if (waiting.current) home(index, false, info.velocity.x);
    } else home(index, !!still, info.velocity.x);
  };
  /** A press with the keyboard has no pointer behind it (detail 0), so nothing flies. */
  const press = (step: 1 | -1) => (event: MouseEvent) => turn(step, !!still || event.detail === 0);
  const keys = (event: KeyboardEvent) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    turn(step, true);
  };

  return (
    <section aria-labelledby={id} aria-roledescription="კარუსელი" onKeyDown={keys}>
      <header className="rd-head">
        <h2 id={id} className="rd-title">შეთავაზებები</h2>
        <span className="nw-arrows">
          <button type="button" className="nw-arrow" aria-label="წინა" aria-disabled={order[0] === 0} onClick={press(-1)}><Line name="back" size={20} /></button>
          <button type="button" className="nw-arrow" aria-label="შემდეგი" onClick={press(1)}><Line name="forward" size={20} /></button>
        </span>
      </header>
      <div ref={deck} className="nw-deck" style={{ '--peek': `${peek}px` } as CSSProperties}>
        {stories.map((story, index) => {
          const rank = order.indexOf(index);
          return (
            <motion.div
              key={story.id}
              className="nw-slot"
              style={{ zIndex: cards[index].z }}
              initial={false}
              animate={rank ? { y: -peek, scale: 0.954 } : { y: 0, scale: 1 }}
              transition={instant || still ? { duration: 0 } : swap}
              inert={rank !== 0}
            >
              <Card story={story} x={cards[index].x} haze={cards[index].haze} front={rank === 0} still={!!still} onGrab={() => cards[index].run?.stop()} onLet={() => cards[index].resume?.()} onRelease={release} />
            </motion.div>
          );
        })}
      </div>
      <span className="nw-said" aria-live="polite">{stories[order[0]].title}</span>
    </section>
  );
}

function Card({ story, x, haze, front, still, onGrab, onLet, onRelease }: { story: Story; x: MotionValue<number>; haze: MotionValue<number>; front: boolean; still: boolean; onGrab: () => void; onLet: () => void; onRelease: (info: PanInfo) => void }) {
  const rotate = useTransform(x, [-380, 0, 380], still ? [0, 0, 0] : [-5, 0, 5]);
  /* In the air it is higher, so its shadow is too. */
  const lift = useTransform(x, [-60, 0, 60], [1, 0, 1]);
  const dragged = useRef(false);
  return (
    <motion.article
      className="nw-card"
      data-story={story.id}
      style={{ x, rotate }}
      drag={front ? 'x' : false}
      dragMomentum={false}
      onPointerDownCapture={() => { dragged.current = false; }}
      onPointerUp={() => { if (!dragged.current && x.get()) onLet(); }}
      onPointerCancel={() => { if (!dragged.current && x.get()) onLet(); }}
      onDragStart={() => { dragged.current = true; onGrab(); }}
      onDragEnd={(_, info) => onRelease(info)}
      onClickCapture={event => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); } }}
    >
      <motion.i className="nw-lift" style={{ opacity: lift }} aria-hidden="true" />
      <img className="nw-object" src={`/prototypes/dashboard/news-${story.id}.webp`} alt="" draggable={false} />
      <div className="nw-text">
        {/* The whole card is pressed. Motion won't drag from a button, so the button is only what the keyboard reaches. */}
        <h3><button type="button" className="nw-open">{story.title}<Line name="right" size={14} /></button></h3>
        <p>{story.line}</p>
      </div>
      <motion.i className="nw-veil" style={{ opacity: haze }} aria-hidden="true" />
    </motion.article>
  );
}
