import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';

export type ListRowProps = {
  title: ReactNode;
  description?: ReactNode;
  /** A label above the title. */
  overline?: ReactNode;
  start?: ReactNode;
  /** An icon, a flag, a Badge, a button, or several of them. */
  end?: ReactNode;
  amount?: ReactNode;
  amountTone?: 'success';
  /** Sits under the text. */
  badge?: ReactNode;
  /** large: 16px title, 14px label and second line. */
  size?: 'medium' | 'large';
  /** top: `start` and `end` line up with the first line of text. */
  align?: 'center' | 'top';
  /** card: a white box. tint: the muted "add new" row. A filled row has no divider. */
  fill?: 'none' | 'card' | 'tint';
  /** inset: starts at the text's left edge. full: runs edge to edge. */
  divider?: 'inset' | 'full' | 'none';
  /** No side padding, for rows inside a Card. */
  flush?: boolean;
  /** Needs `onClick`. */
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function ListRow({ title, description, overline, start, end, amount, amountTone, badge, size = 'medium', align = 'center', fill = 'none', divider = 'inset', flush, selected, onClick, className }: ListRowProps) {
  const classes = cx(
    'mc-row',
    `mc-row--${size}`,
    align === 'top' && 'mc-row--top',
    fill === 'none' ? divider !== 'none' && `mc-row--divider-${divider}` : `mc-row--${fill}`,
    flush && 'mc-row--flush',
    selected && 'is-selected',
    className,
  );
  const content = (
    <>
      {start}
      <span className="mc-row__text">
        <Line className="mc-row__over">{overline}</Line>
        <span className="mc-row__line">
          <Line className="mc-row__title">{title}</Line>
          {amount != null ? <span className={cx('mc-row__amount', amountTone && `is-${amountTone}`)}>{amount}</span> : null}
        </span>
        <Line className="mc-row__desc">{description}</Line>
        {badge}
      </span>
      {end ? <span className="mc-row__end">{end}</span> : null}
    </>
  );
  return onClick
    ? <button type="button" onClick={onClick} aria-pressed={selected} className={classes}>{content}</button>
    : <div className={classes}>{content}</div>;
}
