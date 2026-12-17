import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import type { Tint } from '../lib/tone';

export type CardProps = {
  title?: string;
  /** A tinted fill in place of white. */
  tint?: Tint;
  /** A hairline border, for a white card on a white page. */
  outlined?: boolean;
  /** 24px or 16px. */
  padding?: 'large' | 'small';
  className?: string;
  children?: ReactNode;
};

/** The base card: a rounded box that other content sits on. */
export function Card({ title, tint, outlined, padding = 'large', className, children }: CardProps) {
  return (
    <div className={cx('mc-card', `mc-card--${padding}`, tint && `mc-tint--${tint}`, outlined && 'mc-card--outlined', className)}>
      <Line className="mc-card__title">{title}</Line>
      <div className="mc-card__body">{children}</div>
    </div>
  );
}
