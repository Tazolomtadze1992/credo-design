'use client';

import { HomeHeader, News } from '@/system/recipes';

export default function HomeRecipe() {
  return (
    <div style={{ maxWidth: 390, margin: '0 auto', background: 'var(--bg-additional)' }}>
      <HomeHeader
        name="Username"
        actions={[
          { icon: 'notification', label: 'შეტყობინებები' },
          { icon: 'more', label: 'მენიუ' },
        ]}
      />
      <div className="row" style={{ justifyContent: 'flex-start' }}>
        <News title="Title" badge="New" />
        <News title="Title" seen />
      </div>
    </div>
  );
}
