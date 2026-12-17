'use client';

import { useState } from 'react';
import { AccountRow } from '@/system';

export default function AccountRowDemo() {
  const [account, setAccount] = useState('visa');
  const [currency, setCurrency] = useState('gel');

  return (
    <div className="col">
      <AccountRow
        title="MasterCard Standard"
        starred
        iban="GE68CB*****0005"
        amount="573.03 ₾"
        selected={account === 'mc'}
        onClick={() => setAccount('mc')}
      />
      {/* The currency lines belong to the account above them. */}
      <AccountRow
        title="Visa Gold"
        iban="GE12CB*****1234"
        amount="16,600.00 ₾"
        selected={account === 'visa'}
        onClick={() => setAccount('visa')}
        currencies={[
          { id: 'gel', label: 'GEL', amount: '16,600 ₾' },
          { id: 'usd', label: 'USD', amount: '0 $' },
        ]}
        currency={currency}
        onCurrencyChange={setCurrency}
      />
    </div>
  );
}
