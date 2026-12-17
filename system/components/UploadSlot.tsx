import { cx } from '../lib/cx';
import { Spinner } from '../lib/Spinner';
import { Icon } from './Icon';
import { IconDisc } from './IconDisc';

const discs = {
  default: { icon: 'add', tint: 'secondary' },
  loading: { icon: <Spinner />, tint: 'secondary' },
  error: { icon: 'error', tint: 'error' },
  uploaded: { icon: 'check', tint: 'success' },
} as const;

export type UploadSlotProps = {
  state?: keyof typeof discs;
  label?: string;
  loadingLabel?: string;
  /** Says what went wrong. Tapping the slot tries again. */
  errorLabel?: string;
  fileName?: string;
  onClick?: () => void;
  /** Adds a delete button to an uploaded file. */
  onDelete?: () => void;
  deleteLabel?: string;
  className?: string;
};

export function UploadSlot({ state = 'default', label = 'სურათის ატვირთვა', loadingLabel = 'იტვირთება…', errorLabel = 'ვერ აიტვირთა. სცადეთ თავიდან', fileName = 'ატვირთულია', onClick, onDelete, deleteLabel = 'წაშლა', className }: UploadSlotProps) {
  const text = { default: label, loading: loadingLabel, error: errorLabel, uploaded: fileName }[state];
  const loading = state === 'loading';
  return (
    <div className={cx('mc-upload', `mc-upload--${state}`, className)}>
      <button type="button" className="mc-upload__main" aria-busy={loading || undefined} onClick={loading ? undefined : onClick}>
        <IconDisc {...discs[state]} />
        <span role={state === 'error' ? 'alert' : undefined}>{text}</span>
      </button>
      {state === 'uploaded' && onDelete ? (
        <button type="button" className="mc-upload__delete" aria-label={deleteLabel} onClick={onDelete}>
          <Icon name="delete" size={20} />
        </button>
      ) : null}
    </div>
  );
}
