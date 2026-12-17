'use client';

import { useState } from 'react';

/** Controlled when `value` is passed, otherwise keeps its own state. */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const set = (next: T) => {
    if (!controlled) setInner(next);
    onChange?.(next);
  };
  return [controlled ? value : inner, set] as const;
}
