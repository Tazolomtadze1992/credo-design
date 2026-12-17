import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { Badge } from './Badge';
import { Icon } from './Icon';

export type AccountCardProps = {
  name: string;
  starred?: boolean;
  /** A Badge beside the name. */
  status?: ReactNode;
  balance: string;
  /** The bottom line: the masked card number, with the card's mark if there is one. */
  number?: ReactNode;
  currencies?: string[];
  /** dark: white text on the dark gradient. */
  surface?: 'tint' | 'dark';
  /** Makes the card a button. */
  onClick?: () => void;
  className?: string;
};

export function AccountCard({ name, starred, status, balance, number, currencies, surface = 'tint', onClick, className }: AccountCardProps) {
  const classes = cx('mc-account-card', `mc-account-card--${surface}`, className);
  const content = (
    <>
      <span className="mc-account-card__head">
        <span className="mc-account-card__name">
          {name}
          {starred ? <Icon name="star" size={12} /> : null}
        </span>
        {status}
      </span>
      <span className="mc-account-card__balance">{balance}</span>
      {currencies ? (
        <span className="mc-account-card__chips">
          {currencies.map(currency => <Badge key={currency} size="small" variant="outline">{currency}</Badge>)}
        </span>
      ) : null}
      <Line className="mc-account-card__number">{number}</Line>
    </>
  );
  return onClick ? <button type="button" className={classes} onClick={onClick}>{content}</button> : <div className={classes}>{content}</div>;
}
