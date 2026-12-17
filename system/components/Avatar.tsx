import { cx } from '../lib/cx';
import { Icon } from './Icon';

export type AvatarProps = { name?: string; src?: string; size?: number; className?: string };

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word.charAt(0)).join('');

/** A photo, else the person's initials, else a person icon. */
export function Avatar({ name = '', src, size = 48, className }: AvatarProps) {
  return (
    <span className={cx('mc-avatar', className)} style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}>
      {src ? <img src={src} alt={name} /> : initials(name) || <Icon name="person" size={Math.round(size * 0.5)} />}
    </span>
  );
}
