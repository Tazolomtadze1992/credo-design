import type { ReactNode } from 'react';

export function PageHead({ eyebrow = 'Foundations', title, children }: { eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="sub">{children}</p>
    </>
  );
}

export function Rules({ items }: { items: ReactNode[] }) {
  return <ul className="rules">{items.map((item, index) => <li key={index}><span>{item}</span></li>)}</ul>;
}
