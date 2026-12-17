'use client';

import { useState } from 'react';
import { Radio } from '@/system';

export default function RadioDemo() {
  const [value, setValue] = useState('a');

  return (
    <div className="row">
      {['a', 'b'].map(option => (
        <Radio
          key={option}
          name="r"
          value={option}
          checked={value === option}
          onChange={setValue}
          label={'a' === option ? 'ლარი' : 'დოლარი'}
          description="Description"
        />
      ))}
      <Radio label="Disabled" disabled />
      <Radio label="Checked disabled" checked disabled />
    </div>
  );
}
