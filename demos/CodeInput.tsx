'use client';

import { CodeInput } from '@/system';

export default function CodeInputDemo() {
  return (
    <div className="col">
      <CodeInput defaultValue="24" helper="კოდი გამოგზავნილია ნომერზე 5XX XX XX 21" />
      <CodeInput defaultValue="1234" error="კოდი არასწორია" />
      <CodeInput defaultValue="12" disabled />
    </div>
  );
}
