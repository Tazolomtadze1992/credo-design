import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';
import type { Tint } from '../lib/tone';

export type IconDiscProps = {
  icon?: IconLike;
  /** A logo or a picture instead of the icon. */
  src?: string;
  alt?: string;
  /** A short count instead of the icon. */
  label?: ReactNode;
  /** Diameter in pixels. */
  size?: number;
  /** 16 in discs under 32px, otherwise 20. */
  iconSize?: number;
  /** quiet: the pale ringed disc at the start of a list row. */
  tint?: Tint | 'error' | 'neutral' | 'quiet';
  className?: string;
};

export function IconDisc({ icon = 'hub', src, alt = '', label, size = 40, iconSize = size < 32 ? 16 : 20, tint = 'secondary', className }: IconDiscProps) {
  const content = src ? <img src={src} alt={alt} /> : label != null ? <span className="mc-disc__label">{label}</span> : <IconSlot icon={icon} size={iconSize} />;
  return <span className={cx('mc-disc', src ? 'mc-disc--image' : `mc-soft--${tint}`, className)} style={{ width: size, height: size }}>{content}</span>;
}
