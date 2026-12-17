import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { Avatar } from './Avatar';
import { Icon, type IconName } from './Icon';
import { IconDisc } from './IconDisc';

export type QuickActionProps = {
  /** action: an icon in a disc. person: a photo, or the initials of `label`. add: a plus in a dashed ring. */
  kind?: 'action' | 'person' | 'add';
  label: string;
  /** A second line: a bank, an amount due. */
  detail?: ReactNode;
  detailTone?: 'neutral' | 'error';
  icon?: IconName;
  photo?: string;
  /** The circle's diameter. The piece is 24px wider, so the label has room. */
  size?: 56 | 64 | 72;
  /** What it sits on. brand: the brand gradient. picture: a dark picture. */
  surface?: 'page' | 'brand' | 'picture';
  /** A star badge on the corner. */
  starred?: boolean;
  onClick?: () => void;
  className?: string;
};

export function QuickAction({ kind = 'action', label, detail, detailTone = 'neutral', icon = 'hub', photo, size = 56, surface = 'page', starred, onClick, className }: QuickActionProps) {
  return (
    <button type="button" className={cx('mc-quick', `mc-quick--${kind}`, `mc-quick--${surface}`, className)} style={{ width: size + 24 }} onClick={onClick}>
      <span className="mc-quick__circle">
        {kind === 'person'
          ? <Avatar name={label} src={photo} size={size} />
          : <IconDisc icon={kind === 'add' ? 'add' : icon} size={size} iconSize={24} />}
        {starred ? <span className="mc-quick__star"><Icon name="star" size={10} /></span> : null}
      </span>
      <span className="mc-quick__text">
        <span className="mc-quick__label">{label}</span>
        <Line className={cx('mc-quick__detail', detailTone === 'error' && 'is-error')}>{detail}</Line>
      </span>
    </button>
  );
}
