import { cx } from './cx';

/** The radio's ring alone, for cards that are themselves the button. */
export function RadioMark({ selected }: { selected?: boolean }) {
  return (
    <span className={cx('mc-radio', selected && 'is-checked')}>
      <span className="mc-radio__dot" />
    </span>
  );
}
