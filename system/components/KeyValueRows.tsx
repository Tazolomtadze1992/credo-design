import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type KeyValueRowsProps = { rows: [label: ReactNode, value: ReactNode][]; className?: string };

/** Label and value pairs with a divider between them. */
export function KeyValueRows({ rows, className }: KeyValueRowsProps) {
  return (
    <dl className={cx('mc-kv', className)}>
      {rows.map(([label, value], index) => (
        <div key={index} className="mc-kv__row">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
