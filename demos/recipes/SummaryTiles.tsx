'use client';

import { Card } from '@/system';

export default function SummaryTilesRecipe() {
  return (
    <div className="col" style={{ flexDirection: 'row', gap: 12 }}>
      <div style={{ flex: 1 }}>
        <Card tint="primary" padding="small" title="გადარიცხვა">
          94,000.00 ₾
        </Card>
      </div>
      <div style={{ flex: 1 }}>
        <Card tint="success" padding="small" title="ჩარიცხვა">
          94,000.00 ₾
        </Card>
      </div>
    </div>
  );
}
