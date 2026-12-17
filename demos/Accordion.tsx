'use client';

import { Accordion } from '@/system';

export default function AccordionDemo() {
  return (
    <div className="col">
      <Accordion title="სათაური">ტექსტი</Accordion>
      <Accordion title="სათაური" defaultOpen>
        აქ უნდა იყოს დიდი ტექსტი
      </Accordion>
      <Accordion title="გადახდა" detail="15.12.2026">
        342.00 ₾
      </Accordion>
    </div>
  );
}
