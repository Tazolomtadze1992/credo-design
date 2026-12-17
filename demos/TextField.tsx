'use client';

import { useState } from 'react';
import { TextField } from '@/system';

export default function TextFieldDemo() {
  const [shown, setShown] = useState(false);

  return (
    <div className="col card">
      <TextField label="სახელი" helper="Informative Text" />
      {/* The end icon is a button here: it shows and hides the password. */}
      <TextField
        label="პაროლი"
        type={shown ? 'text' : 'password'}
        defaultValue="secret12"
        iconEnd={shown ? 'eye' : 'eye-off'}
        iconEndLabel={shown ? 'პაროლის დამალვა' : 'პაროლის ჩვენება'}
        onIconEndClick={() => setShown(!shown)}
      />
      <TextField label="პირადი ნომერი" defaultValue="0100" error="Error Text" />
      <TextField label="ძიება" iconStart="search" iconEnd="filter" />
      <TextField label="Disabled" disabled />
    </div>
  );
}
