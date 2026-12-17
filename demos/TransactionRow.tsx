'use client';

import { TransactionRow } from '@/system';

export default function TransactionRowDemo() {
  return (
    <div style={{ maxWidth: 390, margin: '0 auto', background: 'var(--bg-additional)' }}>
      <TransactionRow title="Transaction Title" amount="45.00" meta="13:35 • გადახდა" />
      {/* Money in has a plus as well as the colour. */}
      <TransactionRow direction="in" title="Transaction Title" amount="45.00" meta="13:35 • ჩარიცხვა" />
      <TransactionRow status="pending" title="Transaction Title" amount="45.00" />
      <TransactionRow status="failed" title="Transaction Title" amount="45.00" />
      <TransactionRow status="blocked" title="Transaction Title" amount="45.00" onClick={() => {}} />
    </div>
  );
}
