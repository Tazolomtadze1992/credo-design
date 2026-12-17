'use client';

import { useState } from 'react';
import { TabBar } from '@/system';

export default function TabBarDemo() {
  const [active, setActive] = useState<string | number>(0);

  return (
    <div style={{ maxWidth: 390 }}>
      <TabBar
        value={active}
        onChange={setActive}
        items={[
          { icon: 'home', label: 'მთავარი' },
          { icon: 'transfer', label: 'გადარიცხვები' },
          { icon: 'card', label: 'პროდუქტები' },
          { icon: 'clock', label: 'ისტორია' },
          { icon: 'more', label: 'მეტი' },
        ]}
      />
    </div>
  );
}
