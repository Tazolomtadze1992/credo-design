'use client';

import { Avatar, IconButton, ListRow } from '@/system';

export default function ContactRecipe() {
  return (
    <div style={{ maxWidth: 390, margin: '0 auto', background: 'var(--bg-additional)' }}>
      <ListRow
        title="Ana Beridze"
        description="+995 5XX XX XX XX"
        start={<Avatar name="Ana Beridze" size={40} />}
        end={<IconButton size="small" icon="transfer" label="გადარიცხვა" onClick={() => {}} />}
      />
    </div>
  );
}
