'use client';

import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';

export type SwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  /** Spoken label when there is no visible one. */
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
};

export function Switch({ checked, defaultChecked = false, onChange, label, ariaLabel = 'გადამრთველი', disabled, className }: SwitchProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  return (
    <label className={cx('mc-switch-wrap', disabled && 'is-disabled', className)}>
      <button type="button" role="switch" aria-checked={on ? 'true' : 'false'} aria-label={label ? undefined : ariaLabel} disabled={disabled} className={cx('mc-switch', on && 'is-on')} onClick={() => setOn(!on)}>
        <span className="mc-switch__knob" />
      </button>
      {label ? <span className="mc-choice__label">{label}</span> : null}
    </label>
  );
}
