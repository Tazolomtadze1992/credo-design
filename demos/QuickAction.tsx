'use client';

import { QuickAction } from '@/system';

export default function QuickActionDemo() {
  return (
    <div>
      {/* On the brand gradient: what Shortcut drew. */}
      <div className="row" style={{ background: 'var(--gradient-4)', alignItems: 'flex-start' }}>
        <QuickAction surface="brand" size={72} icon="transfer" label="გადარიცხვა" />
        <QuickAction surface="brand" size={72} icon="card" label="ბარათები" starred />
        <QuickAction surface="brand" size={72} icon="add" label="Long Title" />
      </div>
      {/* Over a dark picture: a 56px glass disc, and the dashed "add". */}
      <div className="row" style={{ background: 'var(--gradient-2)', alignItems: 'flex-start' }}>
        <QuickAction surface="picture" icon="transfer" label="გადარიცხვა" />
        <QuickAction surface="picture" icon="top-up" label="შევსება" />
        <QuickAction surface="picture" kind="add" label="დამატება" />
      </div>
      {/* People: a photo or initials, a second line and a star. What FavouriteItem and ContactVertical drew. */}
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <QuickAction kind="person" size={64} label="David Sarajishvili" detail="-55.00 ₾" detailTone="error" />
        <QuickAction kind="person" size={64} label="Telasi" detail="-22.00 ₾" detailTone="error" />
        <QuickAction kind="person" label="Nino" detail="Credo" />
        <QuickAction kind="person" label="Giorgi" detail="TBC" starred />
        <QuickAction icon="receipt" label="გადახდა" />
        <QuickAction kind="add" label="ახალი" />
      </div>
    </div>
  );
}
