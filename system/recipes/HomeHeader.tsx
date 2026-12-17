import { Avatar } from '../components/Avatar';
import { IconButton } from '../components/IconButton';
import type { HeaderAction } from '../components/PageHeader';
import { cx } from '../lib/cx';
import { Line } from '../lib/Line';

export type HomeHeaderProps = { name?: string; greeting?: string; avatar?: string; actions?: HeaderAction[]; className?: string };

/** The greeting at the top of Home: it was PageHeader's fourth variant. Not a component of the system: it lives with Home. */
export function HomeHeader({ name, greeting = 'გამარჯობა', avatar, actions = [], className }: HomeHeaderProps) {
  return (
    <header className={cx('mc-home-header', className)}>
      <Avatar name={name} src={avatar} size={48} />
      <div className="mc-home-header__text">
        <Line className="mc-home-header__greeting">{greeting}</Line>
        <Line className="mc-home-header__name">{name}</Line>
      </div>
      <div className="mc-home-header__actions">
        {actions.map(action => <IconButton key={action.label} icon={action.icon} label={action.label} size="medium" onClick={action.onClick} />)}
      </div>
    </header>
  );
}
