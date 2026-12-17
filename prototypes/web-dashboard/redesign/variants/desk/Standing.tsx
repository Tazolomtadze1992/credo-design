'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { animate, useMotionValue, useReducedMotion, type MotionValue } from 'motion/react';
import { addDays, type Customer } from '../../data';
import { dayMonth, dayShort, daysFromToday, hiddenMoney, money, moneyParts, percent as percentText, weekday } from '../../format';
import { Tabs } from '../../parts';
import { ENTER, MORPH, OUT, spring } from '../../parts/motion';
import { Icon } from '../../ui';
import { between, chartView, historyDays, pathOf, ranges, totalLine, underOf, type Line, type LineShape, type RangeKey } from './series';
import { Ticks } from './Ticks';

export type Focus = { from: string; to: string } | null;

type Props = {
  customer: Customer;
  hidden: boolean;
  onHide: (hidden: boolean) => void;
  height: number;
  /** How strong the dotted fill is. */
  dots: number;
  shape: LineShape;
  dim: number;
  /** The days being looked at, for the list beside the chart. */
  onFocus: (focus: Focus) => void;
};

const percent = (value: number) => `${value * 100}%`;
/** The line from one place to another, with room round it for its own thickness. */
const stretch = (from: number, to: number) => `inset(-12px calc(${percent(1 - to)} - 2px) -12px ${percent(from)})`;
/** How long the mouse has to rest on a day before the list beside the chart turns to it. */
const REST = 150;

/** The figure, the line under it, and the measuring gesture that ties them together. They lie on the page itself. */
export function Standing({ customer, hidden, onHide, height, dots, shape, dim, onFocus }: Props) {
  const points = useMemo(() => totalLine(customer), [customer]);
  const offered = ranges.filter(range => range.days <= historyDays(points));
  const [range, setRange] = useState<RangeKey>('quarter');
  const days = (offered.find(entry => entry.key === range) ?? offered[0]).days;
  const view = useMemo(() => chartView(points, days, shape), [points, days, shape]);
  const { stops } = view;
  const last = stops.length - 1;

  /** The day under the mouse, and where a measured stretch began. Both are indexes into `stops`. */
  const [cursor, setCursor] = useState<number | null>(null);
  const [anchor, setAnchor] = useState<number | null>(null);
  const measuring = cursor !== null && anchor !== null && anchor !== cursor;
  const from = measuring ? Math.min(anchor, cursor) : null;
  const to = measuring ? Math.max(anchor, cursor) : null;

  /* The marks sit on the day under the mouse at once: nothing between the hand and the line.
     When they go they fade where they are, so the last day and the last stretch are kept. */
  const [kept, setKept] = useState<{ day: number; stretch: [number, number] }>({ day: last, stretch: [0, last] });
  const day = cursor ?? Math.min(kept.day, last);
  const [a, b] = measuring ? [anchor, cursor] : kept.stretch.map(index => Math.min(index, last));
  const read = (stop: number, start: number | null) => {
    if (stop === cursor && start === anchor) return;
    setCursor(stop);
    setAnchor(start);
    setKept(was => ({ day: stop, stretch: start !== null && start !== stop ? [start, stop] : was.stretch }));
  };
  const rest = () => { setCursor(null); setAnchor(null); };

  const left = percent(Math.min(stops[a].x, stops[b].x));
  const band = {
    left,
    width: percent(Math.abs(stops[b].x - stops[a].x)),
    top: percent(Math.min(stops[a].y, stops[b].y)),
    height: percent(Math.abs(stops[b].y - stops[a].y)),
  };

  /* The lit part of the line. It follows the mouse at once, and grows back over the rest of the line when the mouse lets go.
     Written straight to the element: through a motion style it would be drawn one frame after the dot. */
  const still = useReducedMotion();
  const litLine = useRef<HTMLDivElement>(null);
  const litFrom = useMotionValue(0);
  const litTo = useMotionValue(1);
  const opens = from !== null ? stops[from].x : 0;
  const ends = to !== null ? stops[to].x : cursor !== null ? stops[cursor].x : 1;
  useLayoutEffect(() => {
    const paint = () => { if (litLine.current) litLine.current.style.clipPath = stretch(litFrom.get(), litTo.get()); };
    const grow = (value: MotionValue<number>, target: number, back: boolean) => {
      if (value.get() === target && !value.isAnimating()) return;
      if (back && !still) animate(value, target, { duration: ENTER, ease: OUT, onUpdate: paint });
      else value.jump(target);
    };
    grow(litFrom, opens, !measuring);
    grow(litTo, ends, cursor === null);
    paint();
  }, [view, opens, ends, measuring, cursor, still, litFrom, litTo]);

  /* Another stretch of time: the line on the screen turns into the new one, with the dots under it and the level it opened at.
     Picked again halfway, it goes on from the shape it has. The mouse on the chart ends it, so the dot always lies on the line. */
  const far = useRef<SVGPathElement>(null);
  const lit = useRef<SVGPathElement>(null);
  const under = useRef<HTMLElement>(null);
  const opening = useRef<HTMLElement>(null);
  const drawn = useRef<Line>(view.line);
  const settle = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    if (drawn.current === view.line) return;
    const draw = (line: Line) => {
      drawn.current = line;
      for (const path of [far.current, lit.current]) path?.setAttribute('d', pathOf(line));
      if (under.current) under.current.style.clipPath = underOf(line);
      if (opening.current) opening.current.style.top = percent(line[0][1]);
    };
    if (still) return draw(view.line);
    const turn = between(drawn.current, view.line);
    draw(turn(0));
    const run = animate(0, 1, { duration: MORPH, ease: spring, onUpdate: share => draw(turn(share)), onComplete: () => { settle.current = null; draw(view.line); } });
    settle.current = () => { settle.current = null; run.stop(); draw(view.line); };
    return () => { settle.current = null; run.stop(); };
  }, [view, still]);
  useLayoutEffect(() => { if (cursor !== null) settle.current?.(); }, [cursor]);

  useEffect(() => {
    const next = cursor === null ? null
      : from !== null && to !== null ? { from: addDays(stops[from].date, 1), to: stops[to].date }
      : { from: stops[cursor].date, to: stops[cursor].date };
    // The list holds still while the mouse is moving.
    const timer = setTimeout(() => onFocus(next), REST);
    return () => clearTimeout(timer);
  }, [cursor, from, to, stops, onFocus]);

  /* ── Pointer and keys ── */
  const plot = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const stopAt = (clientX: number) => {
    const box = plot.current!.getBoundingClientRect();
    const at = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    return stops.reduce((best, stop, index) => (Math.abs(stop.x - at) < Math.abs(stops[best].x - at) ? index : best), 0);
  };
  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* a pointer that is already gone */ }
    pressed.current = true;
    const stop = stopAt(event.clientX);
    read(stop, stop);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' || pressed.current) read(stopAt(event.clientX), pressed.current ? anchor : null);
  };
  const up = (event: PointerEvent<HTMLDivElement>) => {
    pressed.current = false;
    setAnchor(null);
    if (event.pointerType !== 'mouse') setCursor(null);
  };
  const leave = () => { if (!pressed.current) rest(); };

  const key = (event: KeyboardEvent<HTMLDivElement>) => {
    const jumps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, PageDown: -7, PageUp: 7, Home: -last, End: last };
    if (event.key === 'Escape' && cursor !== null) rest();
    else if (event.key in jumps) {
      const now = cursor ?? last;
      read(Math.min(last, Math.max(0, now + jumps[event.key])), event.shiftKey ? anchor ?? now : null);
    } else return;
    event.preventDefault();
    event.stopPropagation();
  };

  const pick = (next: RangeKey) => { rest(); setRange(next); };

  /* ── What the figure says ── */
  const span = from !== null && to !== null;
  const amount = span ? stops[to].value - stops[from].value : cursor !== null ? stops[cursor].value : customer.total;
  /* How far that is from where the stretch of time opened. Its sign colours the line. */
  const change = span ? amount : amount - stops[0].value;
  const trend = Math.abs(change) < 0.005 ? 'flat' : change > 0 ? 'up' : 'down';
  const share = stops[0].value > 0 ? ` (${percentText(Math.abs(change / stops[0].value) * 100)})` : '';
  /* The figure keeps its name while a day is read: the date rides the crosshair. A measured stretch is a change, and says so. */
  const label = span ? 'ცვლილება' : 'ჩემი ფული';
  const reading = span ? `${dayShort(stops[from].date)} – ${dayShort(stops[to].date)}`
    : daysFromToday(stops[day].date) === 0 ? 'დღეს' : `${dayMonth(stops[day].date)}, ${weekday(stops[day].date)}`;
  const rider = span ? (stops[from].x + stops[to].x) / 2 : stops[day].x;
  const parts = moneyParts(amount);
  const figure = `${parts.sign || (span && amount > 0 ? '+' : '')}${parts.whole}`;
  const said = hidden ? 'დამალულია' : `${figure},${parts.fraction} ${parts.currency}`;

  const now = offered.find(entry => entry.days === days) ?? offered[0];

  return (
    <section className="desk-standing" aria-label="ჩემი ფული" data-state={span ? 'span' : cursor !== null ? 'day' : 'rest'} data-trend={trend}>
      <h1 className="desk-sr">{label}</h1>
      <div className="desk-sum">
        <p className="desk-figure">
          {hidden ? <span aria-label="დამალულია">{hiddenMoney}</span> : <>{figure},{parts.fraction}&nbsp;{parts.currency}</>}
          {/* Holds the total's width while it is hidden, so the eye stays under the pointer that pressed it. */}
          {hidden ? <span className="desk-hold" aria-hidden="true">{money(customer.total)}</span> : null}
        </p>
        <button type="button" className="desk-eye" aria-label={hidden ? 'თანხების ჩვენება' : 'თანხების დამალვა'} aria-pressed={hidden} onClick={() => onHide(!hidden)}>
          <Icon name="eye" size={20} />
          <i className="desk-strike" aria-hidden="true" />
        </button>
      </div>
      {/* The picked tab already names the stretch of time, so it isn't said again here. */}
      <p className="desk-change"><b>{hidden ? '\u00a0' : span ? (stops[from].value > 0 ? percentText((amount / stops[from].value) * 100) : '\u00a0') : <>{money(change, 'GEL', { plus: true })}{share}</>}</b></p>

      <div
        ref={plot}
        className="desk-plot"
        style={{ height }}
        tabIndex={0}
        role="slider"
        aria-label="ფული დროში. ისრებით აირჩიე დღე, Shift-თან ერთად გაზომე მონაკვეთი"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={cursor ?? last}
        aria-valuetext={`${cursor === null ? label : reading}: ${said}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={leave}
        onKeyDown={key}
        onBlur={leave}
      >
        <div className="desk-draw">
          <i ref={opening} className="desk-opening" style={{ top: percent(stops[0].y) }} />
          <i ref={under} className="desk-dots" style={{ clipPath: view.under, opacity: `calc(var(--desk-dots) * ${cursor === null ? dots : dots * dim})` }} />
          <svg className="desk-line desk-line--far" viewBox="0 0 1000 1000" preserveAspectRatio="none" style={{ opacity: cursor === null ? 1 : dim }}><path ref={far} d={view.path} /></svg>
          <div ref={litLine} className="desk-lit">
            <svg className="desk-line" viewBox="0 0 1000 1000" preserveAspectRatio="none"><path ref={lit} d={view.path} /></svg>
          </div>
        </div>
        <i className="desk-rider" style={{ left: percent(rider), translate: `${-rider * 100}% 0` }} aria-hidden="true">{reading}</i>
        <i className="desk-band" style={band} />
        <i className="desk-level" style={{ top: percent(stops[a].y), left }} />
        <i className="desk-level" style={{ top: percent(stops[b].y), left }} />
        <i className="desk-hair desk-hair--from" style={{ left: percent(stops[a].x) }} />
        <i className="desk-hair" style={{ left: percent(stops[day].x) }} />
        <i className="desk-dot desk-dot--from" style={{ left: percent(stops[a].x), top: percent(stops[a].y) }} />
        <i className="desk-dot" style={{ left: percent(stops[day].x), top: percent(stops[day].y) }} />
      </div>

      <Ticks stops={stops} days={days} />

      <div className="desk-ranges">
        <Tabs label="პერიოდი" options={offered.map(entry => ({ value: entry.key, label: entry.label }))} value={now.key} onChange={pick} />
      </div>
    </section>
  );
}
