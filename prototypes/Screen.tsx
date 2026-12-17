import type { ReactNode } from 'react';
import { cx } from '@/system/lib/cx';

/** A fixed bar, a scrolling middle and a fixed footer. */
export function Screen({ nav, footer, children, className }: { nav?: ReactNode; footer?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx('pt-screen', className)}>
      {nav}
      <div className="pt-scroll">{children}</div>
      {footer ? <footer className="pt-footer">{footer}</footer> : null}
    </div>
  );
}
