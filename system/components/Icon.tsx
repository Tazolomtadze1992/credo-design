import { cx } from '../lib/cx';
import { iconPaths, type IconName, type IconPath } from '../icons';

export type { IconName };

export type IconProps = {
  name?: IconName;
  /** Pixels. 24 free-standing, 20 in buttons and inputs, 16 and 12 in badges. */
  size?: number;
  color?: string;
  /** Spoken label. Without it the icon is decorative. */
  title?: string;
  className?: string;
};

export function Icon({ name = 'hub', size = 24, color, title, className }: IconProps) {
  const paths: IconPath[] = iconPaths[name] ?? iconPaths.hub;
  return (
    <svg
      className={cx('mc-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
      style={color ? { color } : undefined}
    >
      {title ? <title>{title}</title> : null}
      {paths.map((path, index) => (
        <path key={index} d={path.d} fillRule={path.evenOdd ? 'evenodd' : undefined} clipRule={path.evenOdd ? 'evenodd' : undefined} />
      ))}
    </svg>
  );
}
