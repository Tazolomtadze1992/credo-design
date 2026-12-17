'use client';

import { useState } from 'react';
import { Chip } from '@/system';

const filters = ['ყველა', 'ბარათები', 'სესხები'];

export default function ChipDemo() {
  const [picked, setPicked] = useState('ყველა');

  return (
    <div>
      {/* A chip that opens a list, and chips that pick. Selected is filled. */}
      <div className="row">
        <Chip iconStart="clock" iconEnd="chevron-down">
          დროპდაუნ
        </Chip>
        {filters.map(filter => (
          <Chip key={filter} selected={picked === filter} onClick={() => setPicked(filter)}>
            {filter}
          </Chip>
        ))}
      </div>
      <div className="row">
        <Chip size="small" iconStart="hub">
          Label
        </Chip>
        <Chip size="small" selected>
          ყველა
        </Chip>
        <Chip size="small" disabled>
          Disabled
        </Chip>
      </div>
    </div>
  );
}
