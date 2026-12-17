import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';
import { ProgressBar } from './ProgressBar';

export type HeaderAction = { icon: IconName; label: string; onClick?: () => void };

export type PageHeaderProps = {
  /** large: big title. default: back, with a label above the title. page: back, title and steps. */
  variant?: 'large' | 'default' | 'page';
  /** Two lines at most. */
  title?: string;
  subtitle?: string;
  media?: ReactNode;
  actions?: HeaderAction[];
  step?: number;
  steps?: number;
  onBack?: () => void;
  /** Spoken label of the back button. */
  backLabel?: string;
  className?: string;
};

function Actions({ actions, size }: { actions?: HeaderAction[]; size: 'medium' | 'small' }) {
  if (!actions?.length) return null;
  return (
    <div className="mc-header__actions">
      {actions.map((action, index) => <IconButton key={index} icon={action.icon} label={action.label} size={size} onClick={action.onClick} />)}
    </div>
  );
}

export function PageHeader({ variant = 'default', title, subtitle, media, actions, step, steps = 1, onBack, backLabel = 'უკან', className }: PageHeaderProps) {
  if (variant === 'large') {
    return (
      <header className={cx('mc-header', 'mc-header--large', className)}>
        <div className="mc-header__row">
          <h1 className="mc-header__title-lg">{title}</h1>
          <Actions actions={actions} size="medium" />
        </div>
        <Line className="mc-header__sub">{subtitle}</Line>
      </header>
    );
  }

  const back = (
    <button type="button" className={cx('mc-header__back', variant === 'default' && 'mc-header__back--sm')} aria-label={backLabel} onClick={onBack}>
      <Icon name="chevron-left" size={20} />
    </button>
  );

  if (variant === 'page') {
    return (
      <header className={cx('mc-header-page', className)}>
        <div className="mc-header mc-header--page">
          {back}
          <div className="mc-header__stack mc-header__center">
            <Line className="mc-header__page-title">{title}</Line>
            {step ? <span className="mc-header__step"><b>{step}</b>{` / ${steps}`}</span> : null}
          </div>
          <div className="mc-header__slot"><Actions actions={actions} size="medium" /></div>
        </div>
        {step ? <ProgressBar value={step / steps} /> : null}
      </header>
    );
  }

  return (
    <header className={cx('mc-header', 'mc-header--default', className)}>
      {back}
      <div className="mc-header__who">
        {media}
        <div className="mc-header__stack">
          <Line className="mc-header__over">{subtitle}</Line>
          <Line className="mc-header__name">{title}</Line>
        </div>
      </div>
      <Actions actions={actions} size="small" />
    </header>
  );
}
