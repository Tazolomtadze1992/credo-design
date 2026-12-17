import type { ReactNode } from 'react';
import { PhoneCase } from './PhoneCase';

/** An iPhone screen: status bar, content, home indicator. Bare for the boards, in its case when you can tap it. */
export function Phone({ bare, tall, dark, children, className = '' }: { bare?: boolean; tall?: boolean; /** Light status bar. */ dark?: boolean; children: ReactNode; className?: string }) {
  const screen = (
    <div className={`ph ${tall ? 'is-tall' : ''} ${className}`} data-theme="light" lang="ka">
      {children}
      <div className={dark ? 'ph-bar is-light' : 'ph-bar'} aria-hidden="true">
        <span>9:41</span>
        {['cellular', 'wifi', 'battery'].map(name => <img key={name} src={`/prototypes/status-${name}${dark ? '-light' : ''}.svg`} alt="" />)}
      </div>
      <i className="ph-home" aria-hidden="true" />
    </div>
  );
  return bare ? screen : <PhoneCase>{screen}</PhoneCase>;
}
