import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import { Button } from './Button';
import type { IconName } from './Icon';
import { IconDisc } from './IconDisc';

type Action = { label: string; onClick?: () => void };

export type EmptyStateProps = { icon?: IconName; title: string; primaryAction?: Action; secondaryAction?: Action; className?: string; children?: ReactNode };

export function EmptyState({ icon = 'hub', title, primaryAction, secondaryAction, className, children }: EmptyStateProps) {
  return (
    <div className={cx('mc-empty', className)}>
      <IconDisc icon={icon} size={56} iconSize={32} tint="neutral" />
      <div className="mc-empty__text">
        <Line className="mc-empty__title">{title}</Line>
        <Line className="mc-empty__body">{children}</Line>
      </div>
      {primaryAction || secondaryAction ? (
        <div className="mc-empty__actions">
          {primaryAction ? <Button fullWidth onClick={primaryAction.onClick}>{primaryAction.label}</Button> : null}
          {secondaryAction ? <Button fullWidth variant="secondary" onClick={secondaryAction.onClick}>{secondaryAction.label}</Button> : null}
        </div>
      ) : null}
    </div>
  );
}
