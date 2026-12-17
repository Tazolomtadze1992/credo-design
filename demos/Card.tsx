'use client';

import { Card, KeyValueRows } from '@/system';

export default function CardDemo() {
  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <Card title="მობილბანკის კურსები">
        <KeyValueRows
          rows={[
            ['USD', '2.69'],
            ['EUR', '2.91'],
            ['GBP', '3.40'],
          ]}
        />
      </Card>
      {/* On a white page the card needs its border. */}
      <Card outlined padding="small" title="Outlined">
        16px padding
      </Card>
      <Card tint="success" padding="small" title="ჩარიცხვა">
        94,000.00 ₾
      </Card>
    </div>
  );
}
