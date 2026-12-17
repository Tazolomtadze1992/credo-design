import { cx } from '../lib/cx';
import { markIcon, type Tone } from '../lib/tone';
import { Icon, type IconName } from './Icon';

export type ResultMarkProps = { tone?: Tone; icon?: IconName; className?: string };

/** Three rings and an icon. The words beside it say what happened, so the mark itself is not read out. */
export function ResultMark({ tone = 'success', icon, className }: ResultMarkProps) {
  return (
    <div className={cx('mc-mark', `mc-mark--${tone}`, className)} aria-hidden="true">
      <span className="mc-mark__r1" />
      <span className="mc-mark__r2" />
      <span className="mc-mark__r3"><Icon name={icon || markIcon[tone]} size={32} /></span>
    </div>
  );
}
