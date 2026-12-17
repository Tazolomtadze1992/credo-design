import { cx } from '../lib/cx';

export type CarouselDotsProps = { count?: number; index?: number; className?: string };

export function CarouselDots({ count = 3, index = 0, className }: CarouselDotsProps) {
  return (
    <div className={cx('mc-dots', className)} aria-hidden="true">
      {Array.from({ length: count }, (_, dot) => <span key={dot} className={cx('mc-dots__dot', dot === index && 'is-active')} />)}
    </div>
  );
}
