'use client';

import { useState } from 'react';
import { Checkbox, IconDisc, ListRow } from '@/system';

/** The small amount field is not a component yet, so the recipe draws it from tokens. */
const amountField = {
  width: 104,
  height: 40,
  padding: '0 16px',
  border: 0,
  borderRadius: 'var(--radius-full)',
  background: 'var(--alpha-50)',
  color: 'var(--gray-900)',
  font: '14px var(--font-sans)',
};

export default function DueRowRecipe() {
  // The screen keeps what was ticked and typed, so it can add up the total.
  const [checked, setChecked] = useState(true);
  const [amount, setAmount] = useState('22.00');

  return (
    <div style={{ maxWidth: 492, margin: '0 auto', background: 'var(--bg-additional)' }}>
      <ListRow
        title="Telasi"
        description="ელექტროენერგია"
        start={
          <>
            <Checkbox checked={checked} onChange={setChecked} />
            <IconDisc icon="document" size={48} tint="neutral" />
          </>
        }
        end={<input style={amountField} value={amount} onChange={event => setAmount(event.target.value)} inputMode="decimal" aria-label="თანხა" disabled={!checked} />}
      />
    </div>
  );
}
