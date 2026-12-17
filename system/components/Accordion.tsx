'use client';

import { useId, type ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { useControlled } from '../lib/useControlled';
import { Icon } from './Icon';

export type AccordionProps = {
  title: ReactNode;
  /** A quieter text after the title: a date, an amount. */
  detail?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onChange?: (open: boolean) => void;
  className?: string;
  children?: ReactNode;
};

export function Accordion({ title, detail, open, defaultOpen = false, onChange, className, children }: AccordionProps) {
  const [isOpen, setOpen] = useControlled(open, defaultOpen, onChange);
  const id = useId();
  return (
    <div className={cx('mc-accordion', isOpen && 'is-open', className)}>
      <button type="button" className="mc-accordion__head" aria-expanded={isOpen} aria-controls={isOpen ? id : undefined} onClick={() => setOpen(!isOpen)}>
        <span>{title}</span>
        <Line className="mc-accordion__detail">{detail}</Line>
        <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={20} />
      </button>
      {isOpen ? <div id={id} className="mc-accordion__body">{children}</div> : null}
    </div>
  );
}
