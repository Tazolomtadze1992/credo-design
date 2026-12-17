'use client';

import { useId, useState } from 'react';
import { cleanAmount } from '../lib/cleanAmount';
import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';

export type AmountInputProps = {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  currency?: string;
  helper?: string;
  /** `true` marks the field; a string also replaces the helper text. */
  error?: boolean | string;
  disabled?: boolean;
  className?: string;
};

export function AmountInput({ label = 'თანხა', value, defaultValue = '', onChange, currency = '₾', helper, error, disabled, className }: AmountInputProps) {
  const [amount, setAmount] = useControlled(value, defaultValue, onChange);
  const [focused, setFocused] = useState(false);
  const id = useId();
  const note = error || helper;
  const state = disabled ? 'disabled' : error ? 'error' : focused ? 'focus' : amount ? 'filled' : 'default';
  return (
    <label className={cx('mc-amount', `mc-amount--${state}`, className)}>
      <span id={`${id}-label`} className="mc-amount__label">{label}</span>
      <span className="mc-amount__row">
        <input
          className="mc-amount__control"
          value={amount}
          placeholder="0.00"
          inputMode="decimal"
          disabled={disabled}
          aria-labelledby={`${id}-label`}
          aria-describedby={note ? `${id}-note` : undefined}
          aria-invalid={error ? 'true' : undefined}
          size={Math.max(4, amount.length + 1)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={event => setAmount(cleanAmount(event.target.value))}
        />
        <span className="mc-amount__currency">{currency}</span>
      </span>
      {note ? <span id={`${id}-note`} className="mc-amount__helper">{typeof error === 'string' ? error : helper}</span> : null}
    </label>
  );
}
