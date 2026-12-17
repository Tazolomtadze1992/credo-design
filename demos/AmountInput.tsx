'use client';

import { AmountInput } from '@/system';

export default function AmountInputDemo() {
  return (
    <div className="row">
      <AmountInput label="თანხა" helper="ხელმისაწვდომი: 1,250.00 ₾" />
      <AmountInput label="თანხა" defaultValue="24.5" helper="Additional Text" />
      <AmountInput label="თანხა" defaultValue="9000" error="არასაკმარისი თანხა" />
      <AmountInput label="თანხა" defaultValue="120" disabled />
    </div>
  );
}
