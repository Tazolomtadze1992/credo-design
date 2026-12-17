'use client';

import { SegmentedControl } from '@/system';

export default function SegmentedControlDemo() {
  return (
    <div className="col">
      <SegmentedControl items={['ანგარიშები', { label: 'ბარათები', dot: true }]} />
    </div>
  );
}
