import { dayShort } from '../../format';
import type { Stop } from './series';

/** The same four places in every stretch of time, the last one today, so a date changes where it is and none has to leave.
    In a week they are every second day. */
const PLACES = [1 / 6.5, 3 / 6.5, 5 / 6.5];

export function Ticks({ stops, days }: { stops: Stop[]; days: number }) {
  const ticks = [...PLACES.map(place => stops[Math.round(place * (days - 0.5))]), stops[stops.length - 1]];
  return (
    <ol className="desk-ticks" aria-hidden="true">
      {ticks.map(({ date, x }, index) => <li key={index} data-end={x === 1 || undefined} style={{ left: `${x * 100}%` }}>{dayShort(date)}</li>)}
    </ol>
  );
}
