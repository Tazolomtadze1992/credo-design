import type { ReactNode } from 'react';
import { IconButton } from '@/system';
import { cx } from '@/system/lib/cx';

/** A panel over the screen. The design system has no sheet yet, so this one only copies the Figma screens. */
export function Sheet({ title, large, onClose, children }: { title: string; large?: boolean; onClose: () => void; children: ReactNode }) {
  return (
    <div className="pt-sheet" role="dialog" aria-modal="true" aria-label={title}>
      <header className={cx('pt-sheet__head', large && 'is-large')}>
        <h2>{title}</h2>
        <IconButton size="medium" icon="close" label="დახურვა" onClick={onClose} />
      </header>
      {children}
    </div>
  );
}
