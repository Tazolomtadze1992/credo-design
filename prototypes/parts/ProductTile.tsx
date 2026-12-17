import { IconDisc, type IconName, type Tint } from '@/system';

/** A product group with its total. The system's Tile has no amount and no white edge. */
export function ProductTile({ icon, tint, label, amount, onClick }: { icon: IconName; tint: Tint; label: string; amount: string; onClick?: () => void }) {
  return (
    <button type="button" className="pt-tile" onClick={onClick}>
      <span className={`pt-tile__box mc-soft--${tint}`}>
        <IconDisc icon={icon} size={48} iconSize={24} tint={tint} />
        <span>
          <span className="pt-tile__label">{label}</span>
          <b>{amount}</b>
        </span>
      </span>
    </button>
  );
}
