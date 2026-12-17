'use client';

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { rates } from '../data';
import './parts.css';

/* What the bank's main page has to show besides the money itself: rates and news. Classes start with rd-. */

/** A few choices in a line, with one glass pill that slides under the picked one. */
export function Tabs<Value extends string>({ label, options, value, onChange }: { label: string; options: { value: Value; label: string }[]; value: Value; onChange: (value: Value) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const index = Math.max(0, options.findIndex(option => option.value === value));
  useLayoutEffect(() => {
    const element = track.current!;
    const place = () => {
      const on = element.children[index + 1] as HTMLElement;
      const [x, w] = [`${on.offsetLeft}px`, `${on.offsetWidth}px`];
      if (element.style.getPropertyValue('--x') === x && element.style.getPropertyValue('--w') === w) return;
      element.style.setProperty('--x', x);
      element.style.setProperty('--w', w);
    };
    /* It slides only when another choice is picked. The first time, and when the text changes size, it is simply there. */
    const jump = () => {
      delete element.dataset.ready;
      place();
      void element.offsetWidth;
      element.dataset.ready = '';
    };
    if (element.dataset.ready === undefined) jump();
    else place();
    const size = () => [...element.children].slice(1).map(child => (child as HTMLElement).offsetWidth).join();
    let was = size();
    const watch = new ResizeObserver(() => { if (size() !== was) { was = size(); jump(); } });
    watch.observe(element);
    return () => watch.disconnect();
  }, [index, options.length]);
  const keys = (event: KeyboardEvent) => {
    const move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!move) return;
    event.preventDefault();
    event.stopPropagation();
    const next = Math.min(options.length - 1, Math.max(0, index + move));
    onChange(options[next].value);
    (track.current!.children[next + 1] as HTMLElement).focus();
  };
  return (
    <div ref={track} className="rd-tabs" role="radiogroup" aria-label={label} onKeyDown={keys}>
      <i aria-hidden="true" />
      {options.map((option, at) => <button key={option.value} type="button" role="radio" aria-checked={at === index} tabIndex={at === index ? 0 : -1} onClick={() => onChange(option.value)}>{option.label}</button>)}
    </div>
  );
}

const four = (value: number) => value.toFixed(4).replace('.', ',');

/** The section's name is the table's first column head, so three rates take four lines. */
export function Rates() {
  return (
    <table className="rd-rates">
      <thead><tr><th scope="col"><h2 className="rd-title">ვალუტის კურსები</h2></th><th scope="col">ყიდვა</th><th scope="col">გაყიდვა</th></tr></thead>
      <tbody>
        {rates.map(rate => (
          <tr key={rate.currency}>
            <th scope="row"><img src={rate.flag} alt="" width={24} height={24} /><span title={rate.name}>{rate.currency}</span></th>
            <td>{four(rate.buy)}</td>
            <td>{four(rate.sell)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export { News } from './News';
