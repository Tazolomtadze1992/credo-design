'use client';

import { Accordion, KeyValueRows } from '@/system';

export default function ScheduleRecipe() {
  return (
    <div className="col">
      <Accordion title="გადახდა" detail="15.12.2026" defaultOpen>
        <KeyValueRows
          rows={[
            ['ძირი', '300.00 ₾'],
            ['პროცენტი', '42.00 ₾'],
            ['საკომისიო', '0.00 ₾'],
            ['ჯამი', '342.00 ₾'],
          ]}
        />
      </Accordion>
    </div>
  );
}
