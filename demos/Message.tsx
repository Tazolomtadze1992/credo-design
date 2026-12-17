'use client';

import { Message } from '@/system';

const tones = ['info', 'success', 'warning', 'error'] as const;

export default function MessageDemo() {
  return (
    <div>
      {/* box: beside the thing it describes. */}
      <div className="col">
        {tones.map(tone => (
          <Message key={tone} tone={tone}>
            Inline feedback description
          </Message>
        ))}
        {/* neutral: a note with no colour. */}
        <Message tone="neutral" title="საიდან">
          აირჩიეთ ანგარიში, საიდანაც გსურთ თანხის ჩამოჭრა
        </Message>
      </div>
      {/* plain: no box. */}
      <div className="row">
        {tones.map(tone => (
          <Message key={tone} variant="plain" tone={tone}>
            Small Feedback
          </Message>
        ))}
      </div>
      {/* banner: edge to edge, at the top of a screen. */}
      <div style={{ maxWidth: 390, margin: '0 auto' }}>
        {(['success', 'error', 'warning'] as const).map(tone => (
          <Message key={tone} variant="banner" tone={tone} title="All Done" onClose={() => {}}>
            Information Text here
          </Message>
        ))}
      </div>
    </div>
  );
}
