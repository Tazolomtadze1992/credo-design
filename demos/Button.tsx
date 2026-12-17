'use client';

import { Button, TextLink } from '@/system';

export default function ButtonDemo() {
  return (
    <div>
      <div className="row">
        <Button>შესვლა</Button>
        <Button variant="secondary">გაუქმება</Button>
        <Button variant="destructive">წაშლა</Button>
        <TextLink>რეგისტრაცია</TextLink>
      </div>
      <div className="row">
        <Button size="medium" iconStart="transfer">
          გადარიცხვა
        </Button>
        <Button size="small" variant="secondary" iconEnd="chevron-right">
          ყველა
        </Button>
        <Button disabled>Disabled</Button>
        <Button variant="secondary" disabled>
          Disabled
        </Button>
      </div>
      {/* Busy keeps the width of the label it covers. */}
      <div className="row">
        <Button busy>გაგრძელება</Button>
        <Button variant="secondary" size="medium" busy>
          გადარიცხვა
        </Button>
        <TextLink size="small" iconEnd="chevron-right">
          დეტალურად
        </TextLink>
        <TextLink disabled>Disabled</TextLink>
      </div>
      {/* A long label wraps instead of running out of the button. */}
      <div className="col" style={{ maxWidth: 280 }}>
        <Button fullWidth>დაადასტურეთ გადარიცხვა სხვა ბანკის ანგარიშზე</Button>
      </div>
    </div>
  );
}
