'use client';

import { useEffect, useRef } from 'react';
import { Chip } from '@/system';

/** A row of terms. The chosen one is bigger and stays in the middle. */
export function MonthPicker({ value, onChange }: { value: number; onChange: (months: number) => void }) {
  const row = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const chosen = row.current?.querySelector<HTMLElement>('.is-selected');
    if (!row.current || !chosen) return;
    row.current.scrollTo({ left: chosen.offsetLeft - (row.current.clientWidth - chosen.offsetWidth) / 2, behavior: moved.current ? 'smooth' : 'instant' });
    moved.current = true;
  }, [value]);
  return (
    <div className="pt-months" ref={row} role="group" aria-label="ვადა">
      {Array.from({ length: 22 }, (_, index) => index + 3).map(months => (
        <Chip key={months} size="small" selected={months === value} onClick={() => onChange(months)}>{`${months} თვე`}</Chip>
      ))}
    </div>
  );
}
