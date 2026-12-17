import { cx } from '../lib/cx';

export type ProgressBarProps = {
  /** 0 to 1. */
  value?: number;
  className?: string;
};

export function ProgressBar({ value = 0, className }: ProgressBarProps) {
  const part = Math.max(0, Math.min(1, value));
  return (
    <div className={cx('mc-progress', className)} role="progressbar" aria-valuenow={Math.round(part * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${part * 100}%` }} />
    </div>
  );
}
