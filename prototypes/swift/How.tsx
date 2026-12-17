import { Badge, Icon, IconDisc, ListRow } from '@/system';
import { capitals } from '@/system/lib/capitals';
import { Sheet } from '../parts/Sheet';
import type { ScreenProps } from '../types';
import type { State } from './state';

const ways = [
  { icon: 'bank', title: 'ანგარიშის ნომრით', number: 'XX001234500800000000', fast: true },
  { icon: 'bank', title: 'ბარათის ნომრით', number: 'XX001234500800000000', fast: true },
  { icon: 'card', title: 'სტანდარტული საერთაშორისო გადარიცხვა', number: '0000 0000 0000 0000', fast: false },
] as const;

export function How({ go, back }: ScreenProps<State>) {
  return (
    <Sheet title="როგორ გსურთ გადარიცხვა?" onClose={back}>
      <div className="pt-ways">
        {ways.map((way, index) => (
          <ListRow
            key={way.title}
            start={<IconDisc icon={way.icon} tint="quiet" />}
            title={way.title}
            description={way.number}
            end={<>{way.fast ? <Badge size="small" tone="success" className="pt-fast">{capitals('სწრაფი')} <Icon name="bolt" size={12} /></Badge> : null}<Icon name="chevron-right" size={24} /></>}
            divider={index < ways.length - 1 ? 'inset' : 'none'}
            onClick={() => { if (!way.fast) go('form'); }}
          />
        ))}
      </div>
    </Sheet>
  );
}
