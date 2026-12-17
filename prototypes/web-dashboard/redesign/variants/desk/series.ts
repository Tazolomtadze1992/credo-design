import { addDays, today, type Customer } from '../../data';

/* "My money" over time, worked out from the rows: today's total minus everything that happened after.
   A move into the customer's own savings changes where the money is, not how much there is. */

const DAY = 864e5;
const at = (date: string, time = '00:00') => Date.parse(`${date}T${time}:00Z`);
const round = (value: number) => Math.round(value * 100) / 100;

export type Point = { t: number; value: number };
/** A place the crosshair can rest: the end of a day. The first one is the day before the range, its opening figure. */
export type Stop = { date: string; value: number; x: number; y: number };
export type LineShape = 'raw' | 'steps' | 'daily';

/** The longest first: it is the one the page opens with. */
export const ranges = [
  { key: 'quarter', label: '3 თვე', days: 91 },
  { key: 'month', label: 'თვე', days: 30 },
  { key: 'week', label: 'კვირა', days: 7 },
] as const;
export type RangeKey = (typeof ranges)[number]['key'];

export function totalLine(customer: Customer) {
  const oldestFirst = [...customer.transactions].reverse();
  const counts = (row: (typeof oldestFirst)[number]) => (row.category === 'saving' ? 0 : row.amount);
  let value = customer.total - oldestFirst.reduce((sum, row) => sum + counts(row), 0);
  const points: Point[] = [{ t: at(oldestFirst[0].date), value: round(value) }];
  for (const row of oldestFirst) points.push({ t: at(row.date, row.time), value: round((value += counts(row))) });
  points.push({ t: at(today, '12:00'), value: customer.total });
  return points;
}

/** How many days of history there are, today included. */
export const historyDays = (points: Point[]) => Math.round((at(today) - points[0].t) / DAY) + 1;

const HOLD = 0.012; // of the plot's width: a wider gap between two rows is drawn as hold, then jump
const SPARSE = 150; // fewer points than this in view: the rows of a day are joined, whatever lies between them
const BIG = 0.2; // of the height: a change this big is a jump, however few rows there are
const JUMP = 0.012; // of the plot's width: how much room such a jump takes, so it leans like the ones in a long view
const PAD = 0.06; // air above the highest and below the lowest point, as a share of the height

const LEAST = 100; // lari from the bottom of the plot to the top, at least
const LEAST_SHARE = 0.05; // and at least this much of what there is: a coffee must not look like a crash

/** What the plot's height stands for. A quiet stretch lies in the middle of it, but the bottom is never below zero unless the money is. */
function scaleOf(values: number[]) {
  const [low, high] = [Math.min(...values), Math.max(...values)];
  const span = Math.max(high - low, LEAST, LEAST_SHARE * Math.abs(high));
  const middle = low - (span - (high - low)) / 2;
  return { bottom: low >= 0 ? Math.max(0, middle) : middle, span };
}

/** A line as points, each a fraction of the plot: 0 to 1 across, 0 (top) to 1 down. */
export type Line = (readonly [across: number, down: number])[];

/** For an SVG 1000 by 1000 that stretches to the plot. */
export const pathOf = (line: Line) => line.map(([across, down], index) => `${index ? 'L' : 'M'}${(across * 1000).toFixed(1)} ${(down * 1000).toFixed(1)}`).join('');
/** Everything under the line, as a clip-path. */
export const underOf = (line: Line) => `polygon(0% 100%, ${line.map(([across, down]) => `${(across * 100).toFixed(2)}% ${(down * 100).toFixed(2)}%`).join(', ')}, 100% 100%)`;

/** How high a line is at each of these places, from the left and from the right: the two differ where it jumps. */
function heights(line: Line, places: number[]) {
  let next = 0;
  return places.map(place => {
    while (next < line.length - 1 && line[next][0] < place) next++;
    if (line[next][0] !== place) {
      const [[x0, y0], [x1, y1]] = [line[Math.max(0, next - 1)], line[next]];
      const down = x1 === x0 ? y1 : y0 + ((y1 - y0) * (place - x0)) / (x1 - x0);
      return [down, down] as const;
    }
    const first = line[next][1];
    while (next < line.length - 1 && line[next + 1][0] === place) next++;
    return [first, line[next][1]] as const;
  });
}

/** Turns one line into another: at every point either of them has, its height goes from the one to the other.
    `turn(0)` is exactly the first and `turn(1)` exactly the second, jumps and all. */
export function between(from: Line, to: Line) {
  const places = [...new Set([...from, ...to].map(([across]) => across))].sort((a, b) => a - b);
  const [was, will] = [heights(from, places), heights(to, places)];
  const pairs = places.flatMap((place, index) => {
    const [[a, b], [c, d]] = [was[index], will[index]];
    return a === b && c === d ? [[place, a, c] as const] : [[place, a, c] as const, [place, b, d] as const];
  });
  return (share: number): Line => pairs.map(([place, a, b]) => [place, a + (b - a) * share] as const);
}

/** The last `days` days as fractions of the plot: 0 to 1 across, 0 (top) to 1 down. */
export function chartView(points: Point[], days: number, shape: LineShape) {
  const start = at(addDays(today, 1 - days));
  const end = points.at(-1)!.t;
  const before = (t: number) => points.findLast(point => point.t < t) ?? points[0];

  const marks: (Point & { date: string })[] = [{ t: start, value: before(start).value, date: addDays(today, -days) }];
  for (let day = 1; day < days; day++) marks.push({ t: start + day * DAY, value: before(start + day * DAY).value, date: addDays(today, day - days) });
  marks.push({ t: end, value: points.at(-1)!.value, date: today });

  const x = (t: number) => (t - start) / (end - start);
  const corner = (point: Point, index: number, all: Point[]) => (index ? [{ t: point.t, value: all[index - 1].value }, point] : [point]);
  let vertices: Point[] = marks;
  if (shape !== 'daily') {
    vertices = [...marks, ...points.filter(point => point.t > start && point.t < end)].sort((a, b) => a.t - b.t);
    /* A balance jumps at a moment. In a long view the level is held until a row that is far from the last one, and rows that
       crowd together are joined: a spiky line. In a week or a month nearly every row is far from the last, and holding each
       one drew stairs. There the rows of a day are joined, the nights stay level, and only a big change is a jump.
       The end of every day is a point of the line either way, so what is read off it is exact. */
    const sparse = vertices.length < SPARSE;
    const big = BIG * scaleOf(vertices.map(point => point.value)).span;
    const lean = (point: Point, index: number, all: Point[]) => {
      const last = all[index - 1];
      const room = JUMP * (end - start);
      return last && Math.abs(point.value - last.value) > big && point.t - last.t > room ? [{ t: point.t - room, value: last.value }, point] : [point];
    };
    vertices = vertices.flatMap((point, index, all) =>
      shape === 'steps' ? corner(point, index, all)
      : sparse ? lean(point, index, all)
      : index && x(point.t) - x(all[index - 1].t) > HOLD ? corner(point, index, all) : [point]);
  }

  const { bottom, span } = scaleOf(vertices.map(point => point.value));
  const y = (value: number) => PAD + (1 - (value - bottom) / span) * (1 - 2 * PAD);

  const corners = vertices.map(point => [x(point.t), y(point.value)] as const);
  return {
    stops: marks.map<Stop>(mark => ({ date: mark.date, value: mark.value, x: x(mark.t), y: y(mark.value) })),
    line: corners as Line,
    path: pathOf(corners),
    under: underOf(corners),
  };
}
export type ChartView = ReturnType<typeof chartView>;
