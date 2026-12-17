import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import type { Tint } from '../lib/tone';
import type { IconName } from './Icon';
import { IconDisc } from './IconDisc';

export type TileProps = {
  icon?: IconName;
  /** A short count in the disc instead of the icon. */
  count?: string;
  title: string;
  description?: ReactNode;
  /** small: 12px text and a 32px disc. large: 14px text and a 48px disc. */
  size?: 'small' | 'large';
  tint?: Tint;
  /** A word in the corner, such as "New". */
  badge?: string;
  /** A dot in the corner when there is no badge. */
  unread?: boolean;
  /** Spoken in place of the dot. */
  unreadLabel?: string;
  onClick?: () => void;
  className?: string;
};

/** A box with an icon on top and one or two lines under it. It fills the width it is given. */
export function Tile({ icon = 'hub', count, title, description, size = 'small', tint = 'secondary', badge, unread, unreadLabel = 'ახალი', onClick, className }: TileProps) {
  return (
    <button type="button" className={cx('mc-tile', `mc-tile--${size}`, `mc-tint--${tint}`, className)} onClick={onClick}>
      <span className="mc-tile__top">
        <IconDisc icon={icon} label={count} size={size === 'large' ? 48 : 32} iconSize={20} tint={tint} />
        {badge ? <span className="mc-tile__badge">{badge}</span> : unread ? <span className="mc-dot"><span className="mc-sr">{unreadLabel}</span></span> : null}
      </span>
      <span className="mc-tile__text">
        <Line className="mc-tile__title">{title}</Line>
        <Line className="mc-tile__desc">{description}</Line>
      </span>
    </button>
  );
}
