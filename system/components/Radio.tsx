'use client';

import type { ReactNode } from 'react';
import { ChoiceText } from '../lib/ChoiceText';
import { cx } from '../lib/cx';

export type RadioProps = {
  name?: string;
  value?: string;
  checked?: boolean;
  /** The group's state belongs to the screen that uses it. */
  onChange?: (value: string) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
};

export function Radio({ name, value, checked = false, onChange, label, description, disabled, className }: RadioProps) {
  return (
    <label className={cx('mc-radio', checked && 'is-checked', disabled && 'is-disabled', className)}>
      <input type="radio" className="mc-sr" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange?.(value ?? '')} />
      <span className="mc-radio__dot" aria-hidden="true" />
      <ChoiceText label={label} description={description} />
    </label>
  );
}
