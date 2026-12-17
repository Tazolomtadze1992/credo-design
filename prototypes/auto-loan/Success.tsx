import { StatusScreen } from '@/system';
import type { ScreenProps } from '../types';
import { initial, type State } from './state';

export function Success({ set, go }: ScreenProps<State>) {
  const home = () => { set(initial); go('home'); };
  return (
    <StatusScreen
      tone="success"
      title="სესხის მოთხოვნა წარმატებით გაიგზავნა"
      text="ჩვენი თანამშრომელი უმოკლეს დროში დაგიკავშირდება"
      actions={[{ label: 'სესხის სტატუსის ნახვა', icon: 'note' }, { label: 'მთავარზე დაბრუნება', icon: 'home-line', onClick: home }]}
      onClose={home}
    />
  );
}
