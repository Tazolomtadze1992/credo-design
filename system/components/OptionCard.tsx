import { cx } from '../lib/cx';
import { Line } from '../lib/Line';
import type { Tint } from '../lib/tone';
import { Icon, type IconName } from './Icon';
import { IconDisc } from './IconDisc';

export type OptionCardProps = {
  icon?: IconName;
  title: string;
  description?: string;
  rates?: string[];
  note?: string;
  tint?: Tint;
  onClick?: () => void;
  className?: string;
};

/** A card that goes somewhere. To pick one of several, use SelectCard. */
export function OptionCard({ icon = 'hub', title, description, rates, note, tint = 'secondary', onClick, className }: OptionCardProps) {
  return (
    <button type="button" className={cx('mc-option', `mc-tint--${tint}`, className)} onClick={onClick}>
      <span className="mc-option__main">
        <IconDisc icon={icon} size={48} tint={tint} />
        <span className="mc-option__text">
          <Line className="mc-option__title">{title}</Line>
          <Line className="mc-option__body">{description}</Line>
        </span>
        <Icon name="chevron-right" size={20} />
      </span>
      {rates ? (
        <span className="mc-option__rates">
          {rates.map(rate => <span key={rate} className={cx('mc-option__rate', `mc-soft--${tint}`)}>{rate}</span>)}
        </span>
      ) : null}
      <Line className="mc-option__note">{note}</Line>
    </button>
  );
}
