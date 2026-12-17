'use client';

import { AccountCard, Badge } from '@/system';

export default function AccountCardDemo() {
  return (
    <div className="col">
      <AccountCard
        name="სახელფასო"
        starred
        balance="16,600.00 ₾"
        status={
          <Badge size="xsmall" tone="error">
            დაბლოკილი
          </Badge>
        }
        currencies={['₾ 16,600', '$ 0', '€ 0']}
      />
      {/* On the dark gradient, with a card number. With `onClick` the card is a button. */}
      <AccountCard
        surface="dark"
        name="Visa Gold"
        balance="2,340.50 ₾"
        number="•••• 4821"
        status={
          <Badge size="xsmall" tone="info">
            ციფრული
          </Badge>
        }
        onClick={() => {}}
      />
    </div>
  );
}
