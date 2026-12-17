import { cx } from '../lib/cx';

export type NewsProps = { title: string; image?: string; badge?: string; seen?: boolean; onClick?: () => void; className?: string };

/** A story card for the Home screen. Not a component of the system: it lives with Home. */
export function News({ title, image, badge, seen, onClick, className }: NewsProps) {
  return (
    <button type="button" className={cx('mc-news', seen && 'is-seen', className)} onClick={onClick}>
      <span className="mc-news__inner" style={image ? { backgroundImage: `url(${image})` } : undefined}>
        {badge ? <span className="mc-news__badge">{badge}</span> : null}
        <span className="mc-news__title">{title}</span>
      </span>
    </button>
  );
}
