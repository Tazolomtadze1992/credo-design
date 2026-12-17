import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';
import { Line } from '../lib/Line';
import { markIcon, toneIcon, type Tone } from '../lib/tone';
import { Icon } from './Icon';
import { IconDisc } from './IconDisc';

export type MessageProps = {
  /** box: a filled box. plain: icon and text only. banner: edge to edge, with an icon disc. */
  variant?: 'box' | 'plain' | 'banner';
  /** `neutral` has no colour and no icon of its own. */
  tone?: Tone | 'neutral';
  title?: string;
  icon?: IconLike;
  /** Adds a close button. */
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
  children?: ReactNode;
};

export function Message({ variant = 'box', tone = 'info', title, icon, onClose, closeLabel = 'დახურვა', className, children }: MessageProps) {
  const banner = variant === 'banner';
  const shown = icon ?? (tone === 'neutral' ? undefined : banner ? markIcon[tone] : toneIcon[tone]);
  return (
    <div className={cx('mc-msg', `mc-msg--${variant}`, `mc-msg--${tone}`, className)} role={tone === 'error' ? 'alert' : tone === 'neutral' ? undefined : 'status'}>
      {banner && shown ? <IconDisc icon={shown} /> : <IconSlot icon={shown} size={20} />}
      <div className="mc-msg__text">
        <Line className="mc-msg__title">{title}</Line>
        <Line className="mc-msg__body">{children}</Line>
      </div>
      {onClose ? (
        <button type="button" className="mc-msg__close" aria-label={closeLabel} onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      ) : null}
    </div>
  );
}
