'use client';

import { SearchField } from '@/system';

export default function SearchFieldDemo() {
  return (
    <div className="col">
      <SearchField placeholder="Search" />
      <SearchField defaultValue="Magti" />
    </div>
  );
}
