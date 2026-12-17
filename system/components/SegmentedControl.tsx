'use client';

import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';

export type SegmentedControlProps = {
  items: (string | { label: string; dot?: boolean })[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  /** Spoken label for the group. */
  label?: string;
  className?: string;
};

/** Switches between views of the same screen. */
export function SegmentedControl({ items, value, defaultValue = 0, onChange, label = 'ხედი', className }: SegmentedControlProps) {
  const [selected, setSelected] = useControlled(value, defaultValue, onChange);
  return (
    <div className={cx('mc-segmented', className)} role="group" aria-label={label}>
      {items.map((item, index) => {
        const { label: text, dot = false } = typeof item === 'string' ? { label: item } : item;
        return (
          <button key={index} type="button" aria-pressed={selected === index} className={cx('mc-segmented__item', selected === index && 'is-active')} onClick={() => setSelected(index)}>
            {text}
            {dot ? <span className="mc-dot" /> : null}
          </button>
        );
      })}
    </div>
  );
}
