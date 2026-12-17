'use client';

import { IconButton } from '@/system';

export default function IconButtonDemo() {
  return (
    <div className="row">
      <IconButton variant="primary" icon="add" label="Add" />
      <IconButton icon="notification" label="Notifications" />
      <IconButton size="medium" icon="search" label="Search" />
      <IconButton size="small" icon="close" label="Close" />
      <IconButton disabled icon="more" label="More" />
    </div>
  );
}
