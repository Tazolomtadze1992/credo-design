'use client';

import { cx } from '../lib/cx';
import { useControlled } from '../lib/useControlled';
import { Icon } from './Icon';

export type SearchFieldProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** Spoken label of the clear button. */
  clearLabel?: string;
  className?: string;
};

export function SearchField({ value, defaultValue = '', onChange, placeholder = 'ძიება', clearLabel = 'გასუფთავება', className }: SearchFieldProps) {
  const [query, setQuery] = useControlled(value, defaultValue, onChange);
  return (
    <label className={cx('mc-search', className)}>
      <Icon name="search" size={24} />
      <input type="search" value={query} placeholder={placeholder} onChange={event => setQuery(event.target.value)} />
      {query ? (
        <button type="button" className="mc-search__clear" aria-label={clearLabel} onClick={() => setQuery('')}>
          <Icon name="close" size={20} />
        </button>
      ) : null}
    </label>
  );
}
