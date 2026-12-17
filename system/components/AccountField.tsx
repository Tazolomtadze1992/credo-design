import { cx } from '../lib/cx';
import { AccountSummary, type Account } from '../lib/AccountSummary';
import { Line } from '../lib/Line';
import { Icon } from './Icon';

export type AccountFieldProps = { label?: string; value?: Account; placeholder?: string; onClick?: () => void; className?: string };

export function AccountField({ label, value, placeholder = 'აირჩიეთ ანგარიში', onClick, className }: AccountFieldProps) {
  return (
    <button type="button" className={cx('mc-account-field', className)} onClick={onClick}>
      <Line className="mc-account-field__label">{label}</Line>
      <span className="mc-account-field__row">
        {value ? <AccountSummary {...value} /> : <span className="mc-account-field__placeholder">{placeholder}</span>}
        <Icon name="chevron-down" size={20} />
      </span>
    </button>
  );
}
