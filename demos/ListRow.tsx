'use client';

import { useState } from 'react';
import { Badge, Icon, IconDisc, ListRow } from '@/system';

const chevron = <Icon name="chevron-right" size={20} />;
/** Flags are not in the system yet: this stands in for one. */
const flag = <span style={{ width: 24, height: 16, borderRadius: 4, background: 'var(--gradient-3)' }} />;

export default function ListRowDemo() {
  const [language, setLanguage] = useState('ka');

  return (
    <div style={{ maxWidth: 390, margin: '0 auto', display: 'grid', gap: 16 }}>
      <div style={{ background: 'var(--bg-additional)' }}>
        <ListRow title="Label" description="Description" start={<IconDisc label="12" tint="error" />} end={chevron} onClick={() => {}} />
        <ListRow overline="Title" title="Content" end={<Icon name="copy" size={20} />} />
        {/* A title on its own is still 44px high. */}
        <ListRow title="ენა: ქართული" selected={language === 'ka'} onClick={() => setLanguage('ka')} />
        <ListRow title="Language: English" selected={language === 'en'} onClick={() => setLanguage('en')} divider="full" />
      </div>

      {/* large: a label above its value, and several things at the end. */}
      <div style={{ background: 'var(--bg-additional)' }}>
        <ListRow
          size="large"
          overline="ვალუტა"
          title="აშშ დოლარი"
          end={
            <>
              {flag}
              <Badge size="small" tone="success">
                აქტიური
              </Badge>
              {chevron}
            </>
          }
          onClick={() => {}}
        />
        {/* large: a 48px logo, a 16px title and a 14px second line. */}
        <ListRow size="large" title="Magti" description="მობილური ბალანსი" start={<IconDisc icon="mobile" size={48} tint="neutral" />} end={chevron} divider="none" onClick={() => {}} />
      </div>

      {/* Filled rows: what SmallList and NewOperationButton drew. */}
      <div style={{ display: 'grid', gap: 8, padding: '0 24px' }}>
        <ListRow fill="card" title="სესხის საწყისი თანხა" end={<Icon name="chevron-right" size={24} />} onClick={() => {}} />
        <ListRow fill="tint" title="გადარიცხე ახალ მიმღებთან" end={<Icon name="add" size={20} />} onClick={() => {}} />
      </div>

      {/* A checklist: what CheckListItem drew. */}
      <div style={{ background: 'var(--bg-additional)' }}>
        <ListRow align="top" divider="none" title="Long Text here" description="Description text here" start={<IconDisc icon="check" size={20} tint="success" />} />
        <ListRow align="top" divider="none" title="უფასო გადარიცხვები" description="კრედოს ანგარიშებს შორის" start={<IconDisc icon="check" size={20} tint="success" />} />
      </div>
    </div>
  );
}
