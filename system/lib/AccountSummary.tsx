import type { ReactNode } from 'react';
import { Icon } from '../components/Icon';
import { Line } from './Line';

export type Account = { title: ReactNode; iban?: string; amount?: string; starred?: boolean; media?: ReactNode };

/** Media, name, IBAN and balance: shared by AccountRow and AccountField. */
export function AccountSummary({ media, title, starred, iban, amount }: Account) {
  return (
    <>
      <span className="mc-account__media">{media || <Icon name="card" size={20} />}</span>
      <span className="mc-account__text">
        <span className="mc-account__title">
          {title}
          {starred ? <Icon name="star" size={12} /> : null}
        </span>
        <Line className="mc-account__iban">{iban}</Line>
      </span>
      <Line className="mc-account__amount">{amount}</Line>
    </>
  );
}
