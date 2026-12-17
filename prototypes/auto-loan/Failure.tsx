import { StatusScreen } from '@/system';
import type { ScreenProps } from '../types';
import { initial, type State } from './state';

export function Failure({ set, go }: ScreenProps<State>) {
  const home = () => { set(initial); go('home'); };
  return (
    <StatusScreen
      tone="error"
      title="დაფიქსირდა შეცდომა"
      text="სესხის მოთხოვნის გაგზავნისას დაფიქსირდა შეცდომა"
      actions={[{ label: 'დახმარება', icon: 'support' }, { label: 'მთავარზე დაბრუნება', icon: 'home-line', onClick: home }]}
      onClose={home}
    />
  );
}
