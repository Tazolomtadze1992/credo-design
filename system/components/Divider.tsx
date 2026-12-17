import { cx } from '../lib/cx';

export type DividerProps = { label?: string; className?: string };

export function Divider({ label, className }: DividerProps) {
  if (!label) return <hr className={cx('mc-divider-line', className)} />;
  return (
    <div className={cx('mc-divider', className)} role="separator">
      <i />
      <span>{label}</span>
      <i />
    </div>
  );
}
