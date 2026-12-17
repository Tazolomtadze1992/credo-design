'use client';

import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { RadioMark } from '../lib/RadioMark';
import { KeyValueRows, type KeyValueRowsProps } from './KeyValueRows';

export type SelectCardProps = {
  /** Cards with the same `name` are one group. */
  name?: string;
  value?: string;
  checked?: boolean;
  /** The group's state belongs to the screen that uses it. */
  onChange?: (value: string) => void;
  title: ReactNode;
  description?: ReactNode;
  amount?: ReactNode;
  rows?: KeyValueRowsProps['rows'];
  /** Which side the radio sits on. */
  radio?: 'start' | 'end';
  disabled?: boolean;
  className?: string;
};

/** A card that is a radio: the whole card picks it. */
export function SelectCard({ name, value, checked = false, onChange, title, description, amount, rows, radio = 'end', disabled, className }: SelectCardProps) {
  return (
    <div className={cx('mc-select', `mc-select--radio-${radio}`, checked && 'is-checked', disabled && 'is-disabled', className)}>
      <label className="mc-select__head">
        <input type="radio" className="mc-sr" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange?.(value ?? '')} />
        <span className="mc-select__text">
          <Line className="mc-select__title">{title}</Line>
          <Line className="mc-select__desc">{description}</Line>
          <Line className="mc-select__amount">{amount}</Line>
        </span>
        <RadioMark selected={checked} />
      </label>
      {rows ? <KeyValueRows rows={rows} /> : null}
    </div>
  );
}
