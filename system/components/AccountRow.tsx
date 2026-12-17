'use client';

import { useId, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { AccountSummary, type Account } from '../lib/AccountSummary';
import { Line } from '../lib/Line';
import { RadioMark } from '../lib/RadioMark';

export type AccountCurrency = { id: string; label: string; amount?: string; flag?: ReactNode };

export type AccountRowProps = Account & {
  selected?: boolean;
  onClick?: () => void;
  /** Currency lines under the account. One of them is picked. */
  currencies?: AccountCurrency[];
  /** The picked line's `id`. */
  currency?: string;
  onCurrencyChange?: (id: string) => void;
  /** Spoken label of the currency lines. */
  currenciesLabel?: string;
  className?: string;
};

export function AccountRow({ selected, onClick, currencies, currency, onCurrencyChange, currenciesLabel = 'ვალუტა', className, ...account }: AccountRowProps) {
  const name = useId();
  return (
    <div className={cx('mc-account-row', selected && 'is-selected', className)}>
      <button type="button" className="mc-account-row__main" onClick={onClick} aria-pressed={selected ? 'true' : 'false'}>
        <AccountSummary {...account} />
      </button>
      {currencies?.length ? (
        <div className="mc-account-row__currencies" role="radiogroup" aria-label={currenciesLabel}>
          {currencies.map(item => (
            <label key={item.id} className="mc-account-row__currency">
              <input type="radio" className="mc-sr" name={name} value={item.id} checked={currency === item.id} onChange={() => onCurrencyChange?.(item.id)} />
              {item.flag}
              <span className="mc-account-row__code">{item.label}</span>
              <Line className="mc-account-row__amount">{item.amount}</Line>
              <RadioMark selected={currency === item.id} />
            </label>
          ))}
        </div>
      ) : null}
    </div>
  );
}
