'use client';

import { ProgressBar } from '@/system';

export default function ProgressBarDemo() {
  return (
    <div className="col">
      <ProgressBar value={0.25} />
      <ProgressBar value={0.75} />
    </div>
  );
}
