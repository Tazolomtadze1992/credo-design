'use client';

import { KeyValueRows } from '@/system';

export default function KeyValueRowsDemo() {
  return (
    <div className="col">
      <KeyValueRows
        rows={[
          ['Title', 'Title'],
          ['საკომისიო', '0.00 ₾'],
          ['ჯამი', '342.00 ₾'],
        ]}
      />
    </div>
  );
}
