import type { ReactNode } from 'react';
import { capitals, spoken } from '../lib/capitals';
import { cx } from '../lib/cx';
import { IconSlot, type IconLike } from '../lib/IconSlot';
import { Spinner } from '../lib/Spinner';

export type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'destructive';
  size?: 'large' | 'medium' | 'small';
  iconStart?: IconLike;
  iconEnd?: IconLike;
  fullWidth?: boolean;
  /** Working: a spinner covers the label, the width stays and taps are ignored. */
  busy?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  className?: string;
  /** Typed in normal letters: the button draws its text in capitals. */
  children?: ReactNode;
};

export function Button({ variant = 'primary', size = 'large', iconStart, iconEnd, fullWidth, busy, disabled, type = 'button', onClick, className, children }: ButtonProps) {
  return (
    <button
      type={busy ? 'button' : type}
      disabled={disabled}
      aria-busy={busy || undefined}
      aria-label={spoken(children)}
      onClick={busy ? undefined : onClick}
      className={cx('mc-btn', `mc-btn--${variant}`, `mc-btn--${size}`, fullWidth && 'mc-btn--full', busy && 'is-busy', className)}
    >
      <IconSlot icon={iconStart} size={20} />
      <span className="mc-btn__label">{capitals(children)}</span>
      <IconSlot icon={iconEnd} size={20} />
      {busy ? <Spinner /> : null}
    </button>
  );
}

export type TextLinkProps = {
  size?: 'medium' | 'small';
  iconStart?: IconLike;
  iconEnd?: IconLike;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  children?: ReactNode;
};

/** Button's text style: an action written as a link, inside or under other content. */
export function TextLink({ size = 'medium', iconStart, iconEnd, disabled, onClick, className, children }: TextLinkProps) {
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={cx('mc-link', `mc-link--${size}`, className)}>
      <IconSlot icon={iconStart} size={20} />
      <span>{children}</span>
      <IconSlot icon={iconEnd} size={20} />
    </button>
  );
}
