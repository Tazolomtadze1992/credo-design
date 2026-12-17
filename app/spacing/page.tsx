import type { Metadata } from 'next';
import { spacing } from '@/content';
import { PageHead } from '@/site/PageHead';

export const metadata: Metadata = { title: 'Spacing' };

const usageOf = (text: string) => text.replace(/^Digits\/Spacing\/\d+\.\s*/, '');
const largest = 64;

export default function SpacingPage() {
  return (
    <>
      <PageHead title="Spacing">A 4px scale from the Digits/Spacing variables. Click a step to copy it.</PageHead>
      <h2>Scale <span className="chip">In Figma</span></h2>
      <div className="card ruler">
        {spacing.map(step => (
          <div key={step.name} className="r" data-copy={`var(--${step.name})`}>
            <span className="mono">{step.name}</span>
            <span className="mono" style={{ color: 'var(--muted)' }}>{step.value}</span>
            <i style={{ width: `${(parseInt(step.value, 10) / largest) * 96}%` }} />
          </div>
        ))}
      </div>
      <h2>Where each step is used</h2>
      <div className="card tbl">
        <table>
          <thead><tr><th>Token</th><th>Value</th><th>Use</th></tr></thead>
          <tbody>
            {spacing.filter(step => usageOf(step.usage)).map(step => (
              <tr key={step.name}><td className="mono">{step.name}</td><td className="mono">{step.value}</td><td>{usageOf(step.usage)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
