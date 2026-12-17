import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';

export type ChipProps = {
  size?: 'large' | 'small';
  iconStart?: IconLike;
  /** `chevron-down` for a chip that opens a list. */
  iconEnd?: IconLike;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
};

export function Chip({ size = 'large', iconStart, iconEnd, selected, disabled, onClick, className, children }: ChipProps) {
  return (
    <button type="button" className={cx('mc-chip', `mc-chip--${size}`, selected && 'is-selected', className)} disabled={disabled} onClick={onClick} aria-pressed={selected}>
      <IconSlot icon={iconStart} size={16} />
      <span>{children}</span>
      <IconSlot icon={iconEnd} size={16} />
    </button>
  );
}
