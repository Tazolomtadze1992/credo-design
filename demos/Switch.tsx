'use client';

import { Switch } from '@/system';

export default function SwitchDemo() {
  return (
    <div className="row">
      <Switch label="Face ID" />
      <Switch defaultChecked label="შეტყობინებები" />
      <Switch disabled ariaLabel="Disabled" />
    </div>
  );
}
