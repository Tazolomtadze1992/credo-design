'use client';

import { useId, useState, type HTMLInputTypeAttribute, type InputHTMLAttributes } from 'react';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';
import { useControlled } from '../lib/useControlled';

export type TextFieldProps = {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  helper?: string;
  /** `true` marks the field; a string also replaces the helper text. */
  error?: boolean | string;
  disabled?: boolean;
  iconStart?: IconLike;
  iconEnd?: IconLike;
  /** Makes the end icon a button, such as "show password". */
  onIconEndClick?: () => void;
  /** Spoken label of that button. */
  iconEndLabel?: string;
  type?: HTMLInputTypeAttribute;
  inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode'];
  multiline?: boolean;
  rows?: number;
  className?: string;
};

export function TextField({ label, value, defaultValue = '', onChange, helper, error, disabled, iconStart, iconEnd, onIconEndClick, iconEndLabel = 'პაროლის ჩვენება', type = 'text', inputMode, multiline, rows = 5, className }: TextFieldProps) {
  const [current, setCurrent] = useControlled(value, defaultValue, onChange);
  const [focused, setFocused] = useState(false);
  const id = useId();
  const note = error || helper;
  const filled = current !== '';
  const state = disabled ? 'disabled' : error ? 'error' : focused ? 'typing' : filled ? 'filled' : 'default';
  const invalid = error ? 'true' : undefined;
  const shared = {
    className: 'mc-field__control',
    value: current,
    disabled,
    inputMode,
    'aria-labelledby': `${id}-label`,
    'aria-describedby': note ? `${id}-note` : undefined,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  return (
    <label className={cx('mc-field', `mc-field--${state}`, multiline && 'mc-field--multiline', (focused || filled) && 'mc-field--float', className)}>
      <span className="mc-field__box">
        {iconStart ? <span className="mc-field__slot"><IconSlot icon={iconStart} size={20} /></span> : null}
        <span className="mc-field__main">
          <span id={`${id}-label`} className="mc-field__label">{label}</span>
          {multiline
            ? <textarea {...shared} rows={rows} aria-invalid={invalid} onChange={event => setCurrent(event.target.value)} />
            : <input {...shared} type={type} aria-invalid={invalid} onChange={event => setCurrent(event.target.value)} />}
        </span>
        {iconEnd && onIconEndClick ? (
          <button type="button" className="mc-field__slot mc-field__action" aria-label={iconEndLabel} disabled={disabled} onClick={onIconEndClick}>
            <IconSlot icon={iconEnd} size={20} />
          </button>
        ) : iconEnd ? <span className="mc-field__slot"><IconSlot icon={iconEnd} size={20} /></span> : null}
      </span>
      {note ? <span id={`${id}-note`} className="mc-field__helper">{typeof error === 'string' ? error : helper}</span> : null}
    </label>
  );
}
