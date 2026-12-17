'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Badge, Button, Chip, CodeInput, TextLink } from '@/system';
import { Keypad } from '../Keypad';
import { Sheet } from './Sheet';

export type CodeSheetProps = {
  title: string;
  heading: string;
  text: string;
  resend: string;
  /** The transfer's version: bigger title, editable number, no keyboard drawn. */
  large?: boolean;
  value: string;
  onChange: (code: string) => void;
  onConfirm: () => void;
  onClose: () => void;
  live: boolean;
};

const LENGTH = 4;
const WAIT = 27;

/** The one-time code step. Both flows have one, with different words and sizes. */
export function CodeSheet({ title, heading, text, resend, large, value, onChange, onConfirm, onClose, live }: CodeSheetProps) {
  const [left, setLeft] = useState(WAIT);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!live || left === 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [live, left]);

  const change = (code: string) => {
    setMissing(false);
    onChange(code);
  };
  const confirm = () => (value.length < LENGTH ? setMissing(true) : onConfirm());
  const again = (): ReactNode => (left ? `${resend} 00:${String(left).padStart(2, '0')}` : resend);

  return (
    <Sheet title={title} large={large} onClose={onClose}>
      <div className={large ? 'pt-code is-large' : 'pt-code'}>
        <h3>{heading}</h3>
        <p>{text}</p>
        {large ? <Chip size="small" iconEnd="edit">571 *** 385</Chip> : <Badge>571 *** 385</Badge>}
        <CodeInput value={value} onChange={change} error={missing} />
        <TextLink size={large ? 'small' : 'medium'} disabled={left > 0} onClick={() => setLeft(WAIT)}>{again()}</TextLink>
        <Button fullWidth onClick={confirm}>დადასტურება</Button>
      </div>
      {large ? null : (
        <Keypad
          suggestion="4721"
          onKey={digits => change((digits.length === LENGTH ? digits : value + digits).slice(0, LENGTH))}
          onDelete={() => change(value.slice(0, -1))}
        />
      )}
    </Sheet>
  );
}
