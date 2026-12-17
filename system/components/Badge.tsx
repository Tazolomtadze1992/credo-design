import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';
import type { Tone } from '../lib/tone';

const iconSize = { large: 20, medium: 20, small: 16, xsmall: 12 };

export type BadgeProps = {
  tone?: Tone | 'neutral';
  /** `outline` and `filled` are drawn in neutral only. */
  variant?: 'soft' | 'outline' | 'filled';
  /** 36, 32, 24 and 18px high. */
  size?: keyof typeof iconSize;
  icon?: IconLike;
  className?: string;
  children?: ReactNode;
};

/** A label with a colour. It can't be tapped: that is a Chip. */
export function Badge({ tone = 'neutral', variant = 'soft', size = 'medium', icon, className, children }: BadgeProps) {
  return (
    <span className={cx('mc-badge', `mc-badge--${size}`, `mc-badge--${variant === 'soft' ? tone : variant}`, className)}>
      <IconSlot icon={icon} size={iconSize[size]} />
      <span>{children}</span>
    </span>
  );
}
