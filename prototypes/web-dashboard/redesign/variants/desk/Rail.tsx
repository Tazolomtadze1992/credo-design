'use client';

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';
import { places, type Customer } from '../../data';
import { Art, Icon } from '../../ui';

const foot = [
  { icon: 'settings', label: 'პარამეტრები' },
  { icon: 'exit', label: 'გასვლა' },
] as const;

/** The home icon filled in, for when it is picked: the bank's own outline with a small door cut out. */
const SolidHome = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
    <path fillRule="evenodd" d="M12.0002 3C11.6585 3 11.317 3.11595 11.0385 3.34863L3.30049 9.81445C3.01361 10.0541 2.9115 10.472 3.102 10.7937C3.34463 11.2032 3.88154 11.2832 4.23066 10.9915L4.50019 10.7666V17.625C4.50019 18.6604 5.33982 19.5 6.37519 19.5H17.6252C18.6606 19.5 19.5002 18.6604 19.5002 17.625V10.7673L19.7697 10.9922C19.91 11.1096 20.08 11.1665 20.2495 11.1665C20.5101 11.1665 20.7687 11.0312 20.9116 10.771C21.0859 10.453 20.9833 10.0513 20.705 9.81885L19.5002 8.81177V5.625C19.5002 5.21062 19.1646 4.875 18.7502 4.875H18.0002C17.5858 4.875 17.2502 5.21062 17.2502 5.625V6.93164L12.9619 3.34863C12.6834 3.11595 12.3419 3 12.0002 3ZM10.5 19.5v-4.25c0-.55.45-1 1-1h1c.55 0 1 .45 1 1v4.25h-3Z" />
  </svg>
);

/** A moon in light, a sun in dark: it shows what a press gives. Drawn to the weight of the bank's icons. */
const ThemeIcon = ({ theme }: { theme: 'light' | 'dark' }) => (
  <svg className="desk-theme" data-theme-now={theme} width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path className="desk-moon" d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8Z" />
    <g className="desk-sun"><circle cx="12" cy="12" r="4" /><path d="M12 3v1.6M12 19.400V21M3 12h1.600M19.400 12H21M5.640 5.640l1.130 1.130M17.230 17.230l1.130 1.130M5.640 18.360l1.130-1.130M17.230 6.770l1.130-1.130" /></g>
  </svg>
);

const WARM = 500; // ms after a tooltip hides in which the next one shows at once

/** The slim rail: one highlight that slides to what is picked, one tooltip that travels with the pointer,
    and a floating pill with the bills that are coming. */
export function Rail({ delay, customer, me, onUpcoming, theme, onTheme }: { delay: number; customer: Customer; /** The customer's photo at the bottom, instead of in the top bar. */ me: boolean; onUpcoming: () => void; theme: 'light' | 'dark'; onTheme: (theme: 'light' | 'dark') => void }) {
  const bills = customer.upcoming.filter(entry => entry.logo).slice(0, 3);
  const [picked, setPicked] = useState(0);
  const [tip, setTip] = useState({ label: '', y: 0, on: false, instant: false });
  const showTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const warmTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const shown = useRef(false);
  const warm = useRef(false);
  useEffect(() => () => [showTimer, hideTimer, warmTimer].forEach(timer => clearTimeout(timer.current)), []);

  const show = (button: HTMLElement, label: string, now: boolean) => {
    clearTimeout(showTimer.current);
    clearTimeout(hideTimer.current);
    // Layout pixels up to the rail, so the canvas's zoom doesn't matter.
    let y = button.offsetHeight / 2;
    for (let node: HTMLElement | null = button; node && node.tagName !== 'NAV'; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
    // Showing already: it glides to the next icon. One was just here, or the keyboard asks: no waiting and no motion.
    const instant = now || (warm.current && !shown.current);
    if (instant || shown.current) {
      shown.current = true;
      setTip({ label, y, on: true, instant });
      return;
    }
    // Otherwise it is placed first and shown after, so it fades in where it belongs.
    setTip({ label, y, on: false, instant: false });
    showTimer.current = setTimeout(() => { shown.current = true; setTip({ label, y, on: true, instant: false }); }, delay);
  };
  /* Leaving one icon for the next must not hide it, so hiding waits a moment for the next icon to claim it. */
  const hide = () => {
    clearTimeout(showTimer.current);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (shown.current) { warm.current = true; clearTimeout(warmTimer.current); warmTimer.current = setTimeout(() => { warm.current = false; }, WARM); }
      shown.current = false;
      setTip(was => ({ ...was, on: false, instant: false }));
    }, 80);
  };

  const step = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button')];
    const next = buttons[buttons.indexOf(document.activeElement as HTMLButtonElement) + (event.key === 'ArrowDown' ? 1 : -1)];
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    next.focus();
  };

  const hint = (label: string) => ({
    onPointerEnter: (event: PointerEvent<HTMLElement>) => { if (event.pointerType === 'mouse') show(event.currentTarget, label, false); },
    onPointerLeave: hide,
    onFocus: (event: FocusEvent<HTMLElement>) => { if (event.currentTarget.matches(':focus-visible')) show(event.currentTarget, label, true); },
    onBlur: hide,
  });

  const item = (icon: (typeof places)[number]['icon'] | (typeof foot)[number]['icon'], label: string, index?: number) => (
    <li key={label}>
      <button
        type="button"
        className="desk-rail-item"
        aria-label={label}
        aria-current={index === picked ? 'page' : undefined}
        onClick={index === undefined ? undefined : () => setPicked(index)}
        {...hint(label)}
      >
        {icon === 'home' && index === picked ? <SolidHome /> : <Icon name={icon} size={20} />}
        <span className="desk-rail-label" aria-hidden="true">{label}</span>
      </button>
    </li>
  );

  const other = theme === 'dark' ? 'light' : 'dark';
  const themeLabel = { light: 'ღია თემა', dark: 'მუქი თემა' };

  return (
    <nav className="desk-rail" aria-label="მთავარი მენიუ" onKeyDown={step}>
      <span className="desk-mark"><img src="/prototypes/dashboard/credo-logo.svg" alt="Credo Bank" width={201} height={32} /></span>
      <ul className="desk-rail-list" style={{ '--i': picked } as CSSProperties}>
        <li className="desk-rail-thumb" aria-hidden="true" />
        {places.map((place, index) => item(place.icon, place.label, index))}
      </ul>
      {bills.length ? (
        <button type="button" className="desk-bills" aria-label={`მოსალოდნელი: ${customer.upcoming.length}`} onClick={onUpcoming} {...hint('მოსალოდნელი')}>
          <span>{customer.upcoming.length}</span>
          {bills.map(bill => <Art key={bill.id} logo={bill.logo} size={22} />)}
        </button>
      ) : null}
      <ul className="desk-rail-list desk-rail-foot">
        <li>
          <button
            type="button"
            className="desk-rail-item"
            aria-label={themeLabel[other]}
            onClick={() => { onTheme(other); setTip(was => ({ ...was, label: themeLabel[theme] })); }}
            {...hint(themeLabel[other])}
          >
            <ThemeIcon theme={theme} />
            <span className="desk-rail-label" aria-hidden="true">{themeLabel[other]}</span>
          </button>
        </li>
        {foot.map(entry => item(entry.icon, entry.label))}
        {me ? (
          <li className="desk-rail-me">
            <button type="button" className="desk-rail-item" aria-label={customer.name} {...hint(customer.name)}>
              <img src="/prototypes/photo-giorgi-profile.png" alt="" width={24} height={24} />
              <span className="desk-rail-label" aria-hidden="true">{customer.name}</span>
            </button>
          </li>
        ) : null}
      </ul>
      <span className="desk-tip" data-on={tip.on || undefined} data-instant={tip.instant || undefined} style={{ translate: `0 calc(${tip.y}px - 50%)` }} aria-hidden="true">{tip.label}</span>
    </nav>
  );
}
