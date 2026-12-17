'use client';

import { EmptyState } from '@/system';

export default function EmptyStateDemo() {
  return (
    <div style={{ maxWidth: 390, margin: '0 auto', padding: '16px 0', display: 'grid', gap: 40 }}>
      <EmptyState
        icon="receipt"
        title="ტრანზაქციები ცარიელია"
        primaryAction={{ label: 'გადარიცხვა' }}
        secondaryAction={{ label: 'შევსება' }}
      >
        პირველი ტრანზაქციის შემდეგ აქ გამოჩნდება
      </EmptyState>
      {/* Nothing to do about it: no button. */}
      <EmptyState icon="search" title="ვერაფერი მოიძებნა">
        სცადეთ სხვა სიტყვა
      </EmptyState>
    </div>
  );
}
