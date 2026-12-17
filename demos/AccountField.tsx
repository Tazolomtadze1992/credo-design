'use client';

import { AccountField } from '@/system';

export default function AccountFieldDemo() {
  return (
    <div className="col">
      <AccountField label="Title" />
      <AccountField
        label="საიდან"
        value={{ title: 'MasterCard Standard', iban: 'GE68CB*****0005', amount: '573.03 ₾' }}
      />
    </div>
  );
}
