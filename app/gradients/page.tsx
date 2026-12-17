import type { Metadata } from 'next';
import { gradients } from '@/content';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Gradients' };

export default function GradientsPage() {
  return (
    <>
      <PageHead title="Gradients">{gradients.note}</PageHead>
      <h2>Styles</h2>
      <div className="shapes" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))' }}>
        {gradients.styles.map(gradient => (
          <button key={gradient.name} className="card shape" data-copy={`var(--${gradient.name})`}>
            <div className="d" style={{ borderRadius: 12, border: 0, height: 110, background: gradient.value }} />
            <b>{gradient.name}</b>
            <span>{gradient.usage}</span>
          </button>
        ))}
      </div>
    </>
  );
}
