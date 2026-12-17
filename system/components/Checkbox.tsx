'use client';

import type { ReactNode } from 'react';
import { ChoiceText } from '../lib/ChoiceText';
import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';
import { Icon } from './Icon';

export type CheckboxProps = {
  label?: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
};

export function Checkbox({ label, description, checked, defaultChecked = false, onChange, disabled, className }: CheckboxProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  return (
    <label className={cx('mc-check', on && 'is-checked', disabled && 'is-disabled', className)}>
      <input type="checkbox" className="mc-sr" checked={on} disabled={disabled} onChange={event => setOn(event.target.checked)} />
      <span className="mc-check__box" aria-hidden="true">{on ? <Icon name="check" size={16} /> : null}</span>
      <ChoiceText label={label} description={description} />
    </label>
  );
}
