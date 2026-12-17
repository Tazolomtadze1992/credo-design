'use client';

import { ResultMark } from '@/system';

export default function ResultMarkDemo() {
  return (
    <div className="row" style={{ gap: 40 }}>
      <ResultMark tone="success" />
      <ResultMark tone="error" />
      <ResultMark tone="warning" icon="clock" />
      <ResultMark tone="info" />
    </div>
  );
}
