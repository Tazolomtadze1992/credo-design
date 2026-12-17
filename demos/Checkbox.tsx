'use client';

import { Checkbox } from '@/system';

export default function CheckboxDemo() {
  return (
    <div className="row">
      <Checkbox label="Label" description="Description" />
      <Checkbox label="ვეთანხმები პირობებს" defaultChecked />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Checked disabled" checked disabled />
    </div>
  );
}
