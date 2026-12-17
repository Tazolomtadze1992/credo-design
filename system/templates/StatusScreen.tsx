import type { ReactNode } from 'react';
import { Button, TextLink } from '../components/Button';
import type { IconName } from '../components/Icon';
import { IconButton } from '../components/IconButton';
import { ResultMark } from '../components/ResultMark';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import type { Tone } from '../lib/tone';

type Action = { label: string; icon?: IconName; onClick?: () => void };

export type StatusScreenProps = {
  tone?: Tone;
  /** Replaces the tone's icon: `clock` for money that is still on its way. */
  icon?: IconName;
  /** What happened, in two lines at most. */
  title: string;
  /** What it means and what happens next. */
  text?: ReactNode;
  recipient?: ReactNode;
  amount?: string;
  fee?: ReactNode;
  /** The link to the full record. */
  details?: Action;
  /** One or two. Going home comes last. */
  actions: [Action] | [Action, Action];
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
};

/** The last screen of a flow. Everything between the title and the buttons can be left out. */
export function StatusScreen({ tone = 'success', icon, title, text, recipient, amount, fee, details, actions, onClose, closeLabel = 'დახურვა', className }: StatusScreenProps) {
  const alone = actions.length === 1;
  return (
    <div className={cx('mc-status-screen', onClose && 'has-close', className)}>
      {onClose ? <IconButton className="mc-status-screen__close" size="medium" icon="close" label={closeLabel} onClick={onClose} /> : null}
      <div className="mc-status-screen__main" role={tone === 'error' ? 'alert' : 'status'}>
        <ResultMark tone={tone} icon={icon} />
        <Line className="mc-status-screen__title">{title}</Line>
        <Line className="mc-status-screen__text">{text}</Line>
        {recipient || amount || fee ? (
          <div className="mc-status-screen__money">
            <Line className="mc-status-screen__recipient">{recipient}</Line>
            <Line className="mc-status-screen__amount">{amount}</Line>
            <Line className="mc-status-screen__fee">{fee}</Line>
          </div>
        ) : null}
        {details ? <TextLink onClick={details.onClick}>{details.label}</TextLink> : null}
      </div>
      <div className="mc-status-screen__actions">
        {actions.map(action => (
          <Button key={action.label} variant="secondary" size={alone ? 'large' : 'medium'} fullWidth iconStart={alone ? undefined : action.icon} onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
