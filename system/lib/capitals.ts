import { Children, type ReactNode } from 'react';

/**
 * Text in capitals, Georgian too. Done on the letters and not with `text-transform`, because some browsers leave
 * Georgian letters as they are.
 */
export function capitals(children: ReactNode): ReactNode {
  return Children.map(children, child => (typeof child === 'string' ? child.toUpperCase() : child));
}

/** The label as it was typed, for screen readers. Nothing when it holds more than text. */
export function spoken(children: ReactNode) {
  const parts = Children.toArray(children);
  return parts.length && parts.every(part => typeof part === 'string' || typeof part === 'number') ? parts.join('') : undefined;
}
