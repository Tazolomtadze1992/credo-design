import { cx } from '../lib/cx';
import { Icon, type IconName } from './Icon';

type TabKey = string | number;

export type TabBarProps = {
  items: { icon?: IconName; label: string; id?: string }[];
  /** The active item's `id`, or its position. */
  value?: TabKey;
  onChange?: (value: TabKey) => void;
  className?: string;
};

export function TabBar({ items, value = 0, onChange, className }: TabBarProps) {
  return (
    <nav className={cx('mc-tabbar', className)}>
      {items.map((item, index) => {
        const active = value === index || (item.id !== undefined && value === item.id);
        return (
          <button key={index} type="button" className={cx('mc-tabbar__item', active && 'is-active')} aria-current={active ? 'page' : undefined} onClick={() => onChange?.(item.id ?? index)}>
            <Icon name={item.icon || 'home'} size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
