'use client';

import { Badge } from '@/system';

const tones = ['success', 'neutral', 'info', 'warning', 'error'] as const;

export default function BadgeDemo() {
  return (
    <div>
      {/* Four sizes: 36, 32, 24 and 18px. */}
      <div className="row">
        {tones.map(tone => (
          <Badge key={tone} tone={tone} size="large" icon={tone === 'success' ? 'check-filled' : undefined}>
            დამტკიცებული
          </Badge>
        ))}
      </div>
      <div className="row">
        <Badge icon="hub">Label</Badge>
        <Badge variant="filled">ყველა</Badge>
        <Badge variant="outline">ბარათები</Badge>
        <Badge tone="info">ციფრული</Badge>
      </div>
      <div className="row">
        <Badge size="small">Label</Badge>
        <Badge size="small" variant="outline" icon="lock">
          დაბლოკილი
        </Badge>
        <Badge size="small" tone="success" icon="check-filled">
          დამტკიცებული
        </Badge>
        <Badge size="small" tone="warning">
          განხილვაში
        </Badge>
        <Badge size="small" tone="error">
          უარყოფილი
        </Badge>
      </div>
      {/* The smallest one is for the corner of a card. */}
      <div className="row">
        <Badge size="xsmall" tone="error">
          დაბლოკილი
        </Badge>
        <Badge size="xsmall" tone="warning">
          არააქტიური
        </Badge>
        <Badge size="xsmall" tone="info">
          ციფრული
        </Badge>
      </div>
    </div>
  );
}
