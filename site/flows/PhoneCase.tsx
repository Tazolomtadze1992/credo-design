import type { ReactNode } from 'react';

const parts = ['glass', 'speaker', 'mute', 'up', 'down', 'power', 'line-tl', 'line-tr', 'line-bl', 'line-br'];

/** The black iPhone from credo-motion. Decoration only: it never takes a tap. */
export function PhoneCase({ children }: { children: ReactNode }) {
  return (
    <div className="iph">
      <div className="iph-shell" aria-hidden="true">{parts.map(part => <i key={part} className={`iph-${part}`} />)}</div>
      {children}
      <div className="iph-island" aria-hidden="true"><i /></div>
    </div>
  );
}
