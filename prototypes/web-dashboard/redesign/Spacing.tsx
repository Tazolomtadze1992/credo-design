import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { measureSpacing, type Band } from './measure-spacing';

const KEPT = 'desk-spacing';

/** Shift + F, as on the Credo website: draws every distance on the page over the page. It stays on over a reload, until the browser tab closes. */
export function useSpacing() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(sessionStorage.getItem(KEPT) === 'on'), []);
  useEffect(() => {
    const toggle = (event: KeyboardEvent) => {
      // `code` is the key's place, so it works with the Georgian keyboard too. Not while you type.
      if (event.code !== 'KeyF' || !event.shiftKey || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable=true]')) return;
      event.preventDefault();
      const next = sessionStorage.getItem(KEPT) !== 'on';
      sessionStorage.setItem(KEPT, next ? 'on' : 'off');
      setOn(next);
    };
    window.addEventListener('keydown', toggle);
    return () => window.removeEventListener('keydown', toggle);
  }, []);
  return on;
}

type Look = { page: Band[]; list: Band[]; hole: string };
const NOTHING: Look = { page: [], list: [], hole: 'none' };

export function Spacing({ theme }: { theme: 'light' | 'dark' }) {
  const [{ page, list, hole }, setLook] = useState<Look>(NOTHING);
  useEffect(() => {
    let last = '';
    // Dials, tabs and the window all move things, so it looks again a few times a second and draws only what changed.
    const look = () => {
      const open = document.querySelector('.desk .rd-pop:not([inert])');
      // An open list shows its own distances, and the page's leave it a hole.
      const box = open?.getBoundingClientRect();
      const next: Look = {
        page: measureSpacing(document.querySelector('.desk')),
        list: measureSpacing(open ?? null),
        hole: box ? `path(evenodd, "M0 0H99999V99999H0ZM${box.left + scrollX} ${box.top + scrollY}h${box.width}v${box.height}h${-box.width}Z")` : 'none',
      };
      const key = JSON.stringify(next);
      if (key !== last) { last = key; setLook(next); }
    };
    look();
    const timer = setInterval(look, 300);
    return () => clearInterval(timer);
  }, []);
  return createPortal(
    <div className="vw-spacing" data-theme={theme} aria-hidden="true">
      <div style={{ clipPath: hole }}>{page.map(drawn)}</div>
      <div>{list.map(drawn)}</div>
    </div>,
    document.body,
  );
}

const drawn = ({ value, ...box }: Band, index: number) => <span key={index} style={box}><b>{value}</b></span>;
