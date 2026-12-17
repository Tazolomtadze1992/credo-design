import { webIcons, type WebIconDrawing, type WebIconName } from '../icons';
import { hiddenMoney, money } from './format';
import type { Currency, Logo } from './data';

/** The bank's own icons, taken from the live page. */
export function Icon({ name, size = 20 }: { name: WebIconName; size?: number }) {
  const { box = '0 0 24 24', paths }: WebIconDrawing = webIcons[name];
  return (
    <svg width={size} height={size} viewBox={box} fill="currentColor" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {paths.map(path => <path key={path.d} d={path.d} fillRule={path.evenOdd ? 'evenodd' : undefined} clipRule={path.evenOdd ? 'evenodd' : undefined} />)}
    </svg>
  );
}

/** Small line marks the bank's set doesn't have. One weight, drawn on a 20px grid. */
const lines = {
  right: 'M8 5l5 5-5 5', left: 'M12 5l-5 5 5 5', down: 'M5 8l5 5 5-5', up: 'M5 12l5-5 5 5', plus: 'M10 4v12M4 10h12', close: 'M5 5l10 10M15 5L5 15',
  search: 'M9 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM13 13l3.5 3.5', check: 'M4 10.5l4 4 8-9', swap: 'M4 7h11l-3-3M16 13H5l3 3',
  back: 'M16 10H4.5M9 5l-5 5 5 5', forward: 'M4 10h11.5M11 5l5 5-5 5', expand: 'M11.5 4H16v4.5M16 4l-5 5M8.5 16H4v-4.5M4 16l5-5', percent: 'M6 14l8-8M7 8a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 7 8ZM13 14.4a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z',
  piggy: 'M9.2 14.2h2.5v1.6h2.5v-2.5c.8-.5 1.4-1.1 1.7-1.7h1.2V8.3h-1.2a4.200 4.200 0 0 0-1.700-2.500V3.300c-1.100 0-2 .5-2.600 1.400H9.200a5 5 0 0 0-5 5c0 1.500.6 2.600 1.700 3.500v2.600h2.500v-1.600ZM13.300 8.600v0M4.200 9.200c-1 0-1.700-.7-1.700-1.700',
} as const;
export function Line({ name, size = 20 }: { name: keyof typeof lines; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <path d={lines[name]} />
    </svg>
  );
}

/** An amount that respects the hide switch. */
export function Money({ amount, currency = 'GEL', hidden, plus, cents }: { amount: number; currency?: Currency; hidden?: boolean; plus?: boolean; cents?: boolean }) {
  return hidden ? <span aria-label="დამალულია">{hiddenMoney}</span> : <>{money(amount, currency, { plus, cents })}</>;
}

/** The picture at the start of a row: a shop's real logo or a person's photo, always the same tile, so a column of them lines up.
    No file, no picture: pass `hold` to keep the tile's place in a list where most rows have one. */
export function Art({ logo, photo, size = 28, hold }: { logo?: Logo; photo?: string; size?: number; hold?: boolean }) {
  if (!logo && !photo) return hold ? <span className="rd-art" style={{ width: size, height: size }} aria-hidden="true" /> : null;
  return (
    <span className="rd-art" data-kind={photo ? 'person' : 'logo'} style={{ width: size, height: size }}>
      <img src={photo ?? logo!.src} alt="" width={size} height={size} />
      {logo?.mark ? <img className="rd-art-mark" src={logo.mark} alt="" /> : null}
    </span>
  );
}
