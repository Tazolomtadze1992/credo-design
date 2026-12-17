'use client';

import { Tile } from '@/system';

const row = (width: number) => ({ gridTemplateColumns: `repeat(auto-fit, ${width}px)`, justifyContent: 'center', gap: 12, padding: '16px 24px', display: 'grid' });

export default function TileDemo() {
  return (
    <div>
      {/* A tile fills its column: the grid sets the width. */}
      <div style={row(114)}>
        <Tile icon="transfer" title="Long Title goes here" />
        <Tile icon="card" title="ბარათის შეკვეთა" badge="New" />
        <Tile tint="primary" count="12" title="Long title here" description="267.00₾" unread />
        <Tile tint="primary" icon="document" title="Internet" description="45.00₾" />
      </div>
      <div style={row(114)}>
        <Tile tint="success" icon="safe" title="ანაბარი" />
        <Tile tint="info" icon="exchange" title="კონვერტაცია" />
        <Tile tint="warning" icon="bolt" title="კომუნალური" />
      </div>
      {/* large: what the vertical CategoryCard drew. */}
      <div style={row(165)}>
        <Tile size="large" icon="bank" badge="New" title="სათაური" description="ეფექტური 12.3%-დან ლარში" />
        <Tile size="large" tint="success" icon="house" title="იპოთეკა" description="ეფექტური 11%-დან" />
      </div>
    </div>
  );
}
