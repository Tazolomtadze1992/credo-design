'use client';

import { IconDisc, PageHeader } from '@/system';

export default function PageHeaderDemo() {
  return (
    <div className="col" style={{ maxWidth: 390, padding: 0, gap: 8 }}>
      <PageHeader
        variant="large"
        title="ბარათები"
        subtitle="Additonal Text"
        actions={[
          { icon: 'search', label: 'Search' },
          { icon: 'add', label: 'Add' },
        ]}
      />
      <PageHeader
        title="Terry Vetrovs"
        subtitle="Transfer to"
        media={<IconDisc icon="bank" tint="neutral" />}
        actions={[
          { icon: 'star', label: 'Favourite' },
          { icon: 'more', label: 'More' },
        ]}
      />
      <PageHeader variant="page" title="Page Title" step={2} steps={4} actions={[{ icon: 'close', label: 'Close' }]} />
      {/* A long title takes a second line. */}
      <PageHeader variant="page" title="გადარიცხვა სხვა ბანკის ანგარიშზე უცხოურ ვალუტაში" />
    </div>
  );
}
