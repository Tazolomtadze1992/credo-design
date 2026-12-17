'use client';

import { OptionCard } from '@/system';

export default function OptionCardDemo() {
  return (
    <div className="col">
      <OptionCard
        icon="card"
        title="სამომხმარებლო"
        description="ეფექტური 12.3%-დან"
        rates={['₾ 9.95%', '$ 9.5%', '€ 8%']}
        note="ეფექტური - ₾9.95%-მდე"
      />
      <OptionCard tint="success" icon="safe" title="ანაბარი" description="წლიური 11%-მდე" />
      <OptionCard tint="info" icon="car" title="ავტოსესხი" description="ეფექტური 14%-დან" />
      <OptionCard tint="warning" icon="installment" title="განვადება" rates={['0%']} />
      <OptionCard tint="primary" icon="credit-card" title="საკრედიტო ბარათი" />
    </div>
  );
}
