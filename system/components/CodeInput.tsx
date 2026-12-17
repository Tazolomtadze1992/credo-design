'use client';

import { useId, useRef, useState } from 'react';
import { changeCell, fillCode, type CodeChange } from '../lib/codeEntry';
import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';

export type CodeInputProps = {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  helper?: string;
  /** `true` marks the cells; a string also replaces the helper text. */
  error?: boolean | string;
  disabled?: boolean;
  /** Spoken label for the group. */
  label?: string;
  /** Spoken label for a cell; its number is added. */
  digitLabel?: string;
  className?: string;
};

export function CodeInput({ length = 4, value, defaultValue = '', onChange, helper, error, disabled, label = 'ერთჯერადი კოდი', digitLabel = 'ციფრი', className }: CodeInputProps) {
  const [code, setCode] = useControlled(value, defaultValue, onChange);
  const [focused, setFocused] = useState(-1);
  const cells = useRef<(HTMLInputElement | null)[]>([]);
  const id = useId();
  const note = typeof error === 'string' ? error : helper;

  const apply = (change: CodeChange | null) => {
    if (!change) return;
    setCode(change.code);
    cells.current[change.focus]?.focus();
  };

  return (
    <div className={cx('mc-code', error && 'mc-code--error', className)} role="group" aria-label={label} aria-describedby={note ? id : undefined}>
      <div className="mc-code__cells">
        {Array.from({ length }, (_, index) => {
          const digit = code[index] ?? '';
          const state = error ? 'error' : focused === index ? 'typing' : digit ? 'filled' : 'default';
          return (
            <input
              key={index}
              ref={node => { cells.current[index] = node; }}
              className={cx('mc-code__cell', `mc-code__cell--${state}`)}
              value={digit}
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              aria-label={`${digitLabel} ${index + 1}`}
              aria-invalid={error ? 'true' : undefined}
              disabled={disabled}
              onFocus={() => setFocused(index)}
              onBlur={() => setFocused(-1)}
              onChange={event => apply(changeCell(code, index, event.target.value, length))}
              onPaste={event => {
                event.preventDefault();
                apply(fillCode(code, index, event.clipboardData.getData('text'), length));
              }}
              onKeyDown={event => {
                if (event.key === 'Backspace' && !digit && index > 0) cells.current[index - 1]?.focus();
              }}
            />
          );
        })}
      </div>
      {note ? <span id={id} className="mc-code__helper">{note}</span> : null}
    </div>
  );
}
