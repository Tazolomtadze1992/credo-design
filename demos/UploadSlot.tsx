'use client';

import { UploadSlot } from '@/system';

export default function UploadSlotDemo() {
  return (
    <div className="col">
      <UploadSlot />
      <UploadSlot state="loading" />
      <UploadSlot state="error" />
      <UploadSlot state="uploaded" fileName="passport.jpg" onDelete={() => {}} />
    </div>
  );
}
