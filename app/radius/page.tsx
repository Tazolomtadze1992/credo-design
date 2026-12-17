import type { Metadata } from 'next';
import { radius, shadows } from '@/content';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Radius & elevation' };

export default function RadiusPage() {
  return (
    <>
      <PageHead title="Radius & elevation">Rounded, never sharp, and mostly flat: surfaces separate by colour first, shadow second.</PageHead>
      <h2>Corners</h2>
      <div className="shapes">
        {radius.map(corner => (
          <button key={corner.name} className="card shape" data-copy={`var(--${corner.name})`}>
            <div className="d" style={{ borderRadius: corner.value }} />
            <b>{corner.name} · {corner.value}</b>
            <span>{corner.usage}</span>
          </button>
        ))}
      </div>
      <h2>Shadows</h2>
      <div className="shapes">
        {shadows.map(shadow => (
          <button key={shadow.name} className="card shape" data-theme="light" data-copy={`var(--${shadow.name})`}>
            <div className="d" style={{ borderRadius: 12, background: 'var(--bg-additional)', border: 0, boxShadow: shadow.value }} />
            <b>{shadow.name}</b>
            <span>{shadow.usage}</span>
          </button>
        ))}
      </div>
    </>
  );
}
