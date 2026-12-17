'use client';

import { CarouselDots } from '@/system';

export default function CarouselDotsDemo() {
  return (
    <div className="row">
      <CarouselDots index={0} />
      <CarouselDots index={1} />
      <CarouselDots index={2} count={4} />
    </div>
  );
}
