import { ListRow } from '@/system';

/** Label above its value, for checking what was typed. Key value rows put them side by side, which long Georgian labels don't fit. */
export function DetailRow({ label, value, flag, last }: { label: string; value: string; flag?: string; last?: boolean }) {
  return (
    <ListRow
      className="pt-detail"
      size="large"
      overline={label}
      title={value}
      end={flag ? <span className="pt-detail__flag"><img src={flag} width={32} height={32} alt="" /></span> : null}
      divider={last ? 'none' : 'inset'}
    />
  );
}
