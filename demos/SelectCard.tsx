'use client';

import { useState } from 'react';
import { SelectCard } from '@/system';

export default function SelectCardDemo() {
  const [plan, setPlan] = useState('12');
  const [currency, setCurrency] = useState('gel');

  return (
    <div>
      {/* Each group is a real radio group: the arrow keys move between the cards. */}
      <div className="col">
        <SelectCard
          name="plan"
          value="12"
          checked={plan === '12'}
          onChange={setPlan}
          title="12 თვე"
          amount="342.00 ₾"
          rows={[
            ['პროცენტი', '12.3%'],
            ['საკომისიო', '0.00 ₾'],
          ]}
        />
        <SelectCard name="plan" value="24" checked={plan === '24'} onChange={setPlan} title="24 თვე" amount="180.00 ₾" />
        <SelectCard name="plan" value="36" title="36 თვე" amount="120.00 ₾" disabled />
      </div>
      {/* The radio at the start, with a second line: what RadioBox drew. */}
      <div className="row">
        {[
          ['gel', 'ლარი'],
          ['usd', 'დოლარი'],
          ['eur', 'ევრო'],
        ].map(([id, label]) => (
          <SelectCard
            key={id}
            name="currency"
            value={id}
            checked={currency === id}
            onChange={setCurrency}
            radio="start"
            title={label}
            description="ანგარიში"
          />
        ))}
      </div>
    </div>
  );
}
