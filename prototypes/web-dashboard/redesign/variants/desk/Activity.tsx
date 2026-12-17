import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { categoryNames, type Customer, type Logo } from '../../data';
import { OUT } from '../../parts/motion';
import { daysFromToday, dayLabel, dayShort } from '../../format';
import { Art, Icon, Line, Money } from '../../ui';
import type { Focus } from './Standing';

export type ActivityTab = 'done' | 'coming';
const tabs = [{ value: 'done', label: 'ოპერაციები' }, { value: 'coming', label: 'მოსალოდნელი' }] as const;

const short = (date: string) => (Math.abs(daysFromToday(date)) <= 1 ? dayLabel(date) : dayShort(date));

type Row = { id: string; date: string; title: string; when: string; note: string; amount: number; logo?: Logo };

/** One glass panel with two lists: what happened and what is coming.
    When the mouse rests on a day of the chart, the first list turns to that day and lights it. */
export function Activity({ customer, hidden, focus, count, tab, onTab }: { customer: Customer; hidden: boolean; focus: Focus; count: number; tab: ActivityTab; onTab: (tab: ActivityTab) => void }) {
  const offered = customer.upcoming.length ? tabs : tabs.slice(0, 1);
  const shown = offered.some(entry => entry.value === tab) ? tab : 'done';
  const all = customer.transactions;
  const first = focus ? Math.max(0, all.findIndex(row => row.date <= focus.to)) : 0;
  const start = Math.max(0, Math.min(first, all.length - count));
  const rows: Row[] = shown === 'coming'
    ? customer.upcoming.slice(0, count).map(row => ({ ...row, when: short(row.date), note: '' }))
    : all.slice(start, start + count).map(row => ({ ...row, when: `${short(row.date)}, ${row.time}`, note: categoryNames[row.category] === row.title ? '' : categoryNames[row.category] }));
  // As many rows as the longer list has: its place is kept, whichever is shown.
  const tall = Math.min(count, Math.max(all.length, customer.upcoming.length));
  // Pictures only where most rows have a real one; the few without get a plain arrow: in or out.
  const pictured = rows.filter(row => row.logo).length * 2 >= rows.length;
  const lit = (row: Row) => (focus && shown === 'done' && row.date >= focus.from && row.date <= focus.to) || undefined;

  /* Every logo is loaded before its row is shown, so no row comes in with an empty circle. */
  useEffect(() => {
    for (const row of [...customer.transactions, ...customer.upcoming]) for (const src of [row.logo?.src, row.logo?.mark]) if (src) new Image().src = src;
  }, [customer]);

  /* The whole list turns at once, with one short fade. */
  const list = useRef<HTMLUListElement>(null);
  const page = shown === 'done' ? `${focus?.from} ${focus?.to}` : '';
  const before = useRef(page);
  useLayoutEffect(() => {
    const turned = before.current && page && before.current !== page;
    before.current = page;
    if (turned) list.current?.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 120, easing: `cubic-bezier(${OUT})` });
  }, [page]);

  return (
    <div className="desk-place">
      {/* Unseen, as tall as the longer of the two lists. It keeps the place, so nothing on the page moves when the list is changed. */}
      <div className="desk-activity desk-keep" aria-hidden="true">
        <div className="rd-head"><div className="desk-names">{offered.map(entry => <span key={entry.value} className="rd-title">{entry.label}</span>)}</div><span className="rd-square" /></div>
        <div className="desk-rows" style={{ '--rows': tall } as CSSProperties}>
          {Array.from({ length: tall }, (_, index) => <span key={index} className="desk-row"><span className="desk-row-name"><b>&nbsp;</b><small>&nbsp;</small></span></span>)}
        </div>
      </div>
      <section className="rd-glass desk-activity" data-list={shown} style={{ '--rows': shown === 'done' ? tall : rows.length } as CSSProperties} aria-label={tabs.find(entry => entry.value === shown)!.label}>
        <header className="rd-head">
          <div className="desk-names" role="group" aria-label="სიები">
            {offered.length > 1
              ? offered.map(entry => <button key={entry.value} type="button" className="rd-title" aria-pressed={entry.value === shown} onClick={() => onTab(entry.value)}>{entry.label}</button>)
              : <h2 className="rd-title">{offered[0].label}</h2>}
          </div>
          <button type="button" className="rd-square" aria-label="ყველა ოპერაცია" title="ყველა ოპერაცია"><Line name="expand" size={16} /></button>
        </header>
        <ul ref={list} key={shown} className="desk-rows" data-dimmed={(focus && shown === 'done') || undefined}>
          {rows.map(row => (
            <li key={row.id} data-lit={lit(row)}>
              <button type="button" className="desk-row">
                {!pictured ? null : row.logo ? <Art logo={row.logo} size={32} /> : <span className="rd-disc" style={{ width: 32, height: 32 }}><Icon name={row.amount > 0 ? 'in' : 'out'} size={16} /></span>}
                <span className="desk-row-name"><b>{row.title}</b><small>{row.when}</small></span>
                <span className="desk-row-sum"><b data-in={row.amount > 0 || undefined}><Money amount={row.amount} hidden={hidden} plus /></b>{row.note ? <small>{row.note}</small> : null}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
