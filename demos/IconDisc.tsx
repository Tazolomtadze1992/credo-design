'use client';

import { IconDisc } from '@/system';

const tints = ['secondary', 'primary', 'success', 'info', 'warning', 'error', 'neutral', 'quiet'] as const;

export default function IconDiscDemo() {
  return (
    <div>
      <div className="row">
        {tints.map(tint => (
          <IconDisc key={tint} icon="transfer" tint={tint} />
        ))}
      </div>
      {/* 20 to 72px. A count or a picture can take the icon's place. */}
      <div className="row">
        <IconDisc icon="check" size={20} tint="success" />
        <IconDisc icon="card" size={32} />
        <IconDisc label="12" tint="error" />
        <IconDisc icon="bank" size={48} tint="neutral" />
        <IconDisc icon="receipt" size={56} iconSize={32} tint="neutral" />
        <IconDisc icon="send" size={72} iconSize={24} />
      </div>
    </div>
  );
}
