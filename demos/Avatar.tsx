'use client';

import { Avatar } from '@/system';

export default function AvatarDemo() {
  return (
    <div className="row">
      <Avatar name="David Sarajishvili" size={64} />
      <Avatar name="Nino K" size={48} />
      <Avatar size={40} />
      <Avatar name="Terry Vetrovs" size={32} />
    </div>
  );
}
