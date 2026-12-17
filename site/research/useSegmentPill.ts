'use client';

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

/**
 * A pill that slides behind a segmented switch to the chosen button, from credo-motion.
 * Only a change the person makes slides: call `slide()` in the click handler. A restored value, a font load or a
 * resize puts the pill in place at once.
 */
export function useSegmentPill(value: string) {
  const barRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const slideNext = useRef(false);

  const place = useCallback((slide: boolean) => {
    const pill = pillRef.current;
    const chosen = barRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!pill || !chosen) return;
    pill.style.transition = slide ? '' : 'none';
    pill.style.transform = `translate(${chosen.offsetLeft}px, ${chosen.offsetTop}px)`;
    pill.style.width = `${chosen.offsetWidth}px`;
    pill.style.height = `${chosen.offsetHeight}px`;
    if (!slide) pill.getBoundingClientRect();
    pill.dataset.placed = 'true';
  }, []);

  useLayoutEffect(() => {
    place(slideNext.current);
    slideNext.current = false;
  }, [value, place]);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    document.fonts?.ready.then(() => place(false));
    const observer = new ResizeObserver(() => place(false));
    observer.observe(bar);
    return () => observer.disconnect();
  }, [place]);

  return { barRef, pillRef, slide: () => { slideNext.current = true; } };
}
