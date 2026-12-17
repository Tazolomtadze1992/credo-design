import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';

export type IconButtonProps = {
  icon?: IconLike;
  /** Spoken label, required because the button has no text. */
  label: string;
  variant?: 'primary' | 'secondary';
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
};

export function IconButton({ icon = 'hub', label, variant = 'secondary', size = 'large', disabled, onClick, className }: IconButtonProps) {
  return (
    <button type="button" disabled={disabled} onClick={onClick} aria-label={label} className={cx('mc-btn', 'mc-icon-btn', `mc-btn--${variant}`, `mc-icon-btn--${size}`, className)}>
      <IconSlot icon={icon} size={20} />
    </button>
  );
}
