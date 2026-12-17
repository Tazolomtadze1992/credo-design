import { TextField } from '@/system';
import { cx } from '@/system/lib/cx';

export type SelectFieldProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  flag?: string;
  disabled?: boolean;
  error?: string;
  /** Grey while empty, as the transfer form draws it. */
  quiet?: boolean;
};

/** The text field's look over the phone's own picker. */
export function SelectField({ label, value, options, onChange, flag, disabled, error, quiet }: SelectFieldProps) {
  return (
    <div className={cx('pt-select', quiet && !value && 'is-quiet')}>
      <div inert>
        <TextField label={label} value={value} error={error} iconStart={flag ? <img src={flag} width={40} height={40} alt="" /> : undefined} iconEnd="chevron-down" />
      </div>
      <select aria-label={label} value={value} disabled={disabled} onChange={event => onChange(event.target.value)}>
        <option value="" disabled>{label}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </div>
  );
}
