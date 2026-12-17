import type { ReactNode } from 'react';
import { Icon, type IconName } from '../components/Icon';

/** An icon by name, or any node the caller brings. */
export type IconLike = IconName | Exclude<ReactNode, string>;

export function IconSlot({ icon, size }: { icon?: IconLike; size: number }) {
  if (!icon) return null;
  return typeof icon === 'string' ? <Icon name={icon as IconName} size={size} /> : icon;
}
