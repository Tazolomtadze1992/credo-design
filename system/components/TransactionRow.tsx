import { Badge } from './Badge';
import type { IconName } from './Icon';
import { IconDisc } from './IconDisc';
import { ListRow } from './ListRow';

const statuses = {
  pending: { icon: 'clock', label: 'მუშავდება' },
  failed: { icon: 'error', label: 'ვერ შესრულდა' },
  blocked: { icon: 'lock', label: 'დაბლოკილი' },
} as const;

export type TransactionRowProps = {
  /** in: money that came in. It gets a plus; money out gets a minus. */
  direction?: 'out' | 'in';
  /** Anything but `done` shows a badge in place of `meta`. */
  status?: 'done' | keyof typeof statuses;
  /** Replaces the status's own words. */
  statusLabel?: string;
  title: string;
  amount: string;
  currency?: string;
  meta?: string;
  icon?: IconName;
  /** A merchant's logo instead of the icon. */
  logo?: string;
  /** Spoken before the amount. */
  inLabel?: string;
  outLabel?: string;
  onClick?: () => void;
  className?: string;
};

export function TransactionRow({ direction = 'out', status = 'done', statusLabel, title, amount, currency = '₾', meta, icon, logo, inLabel = 'შემოსული', outLabel = 'გასული', onClick, className }: TransactionRowProps) {
  const income = direction === 'in';
  const state = status === 'done' ? null : statuses[status];
  return (
    <ListRow
      className={className}
      onClick={onClick}
      title={title}
      start={<IconDisc src={logo} icon={icon || (income ? 'arrow-inward' : 'arrow-outward')} tint="quiet" />}
      amount={
        <>
          <span className="mc-sr">{income ? inLabel : outLabel} </span>
          {`${income ? '+' : '-'}${amount} ${currency}`}
        </>
      }
      amountTone={income ? 'success' : undefined}
      description={state ? null : meta}
      badge={state ? <Badge size="small" variant="outline" icon={state.icon}>{statusLabel || state.label}</Badge> : null}
    />
  );
}
