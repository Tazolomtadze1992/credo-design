import { StatusScreen } from '@/system';
import type { ScreenProps } from '../types';
import { FEE, initial, signOf, type State } from './state';

export function Processing({ state, set, go }: ScreenProps<State>) {
  const sign = signOf(state.currency);
  return (
    <StatusScreen
      tone="warning"
      icon="clock"
      title="ტრანზაქცია მუშავდება"
      recipient={`მიმღები: ${state.name}`}
      amount={`${state.amount}${sign}`}
      fee={`საკომისიო: ${FEE.toFixed(2)}${sign}`}
      details={{ label: 'დეტალების ნახვა' }}
      actions={[{ label: 'მთავარზე დაბრუნება', onClick: () => { set(initial); go('operations'); } }]}
    />
  );
}
