import { OptionCard, PageHeader } from '@/system';
import { People } from '../parts/People';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

export function Hub({ go, back }: ScreenProps<State>) {
  return (
    <Screen nav={<PageHeader variant="page" title="საერთაშორისო გადარიცხვა" onBack={back} />}>
      <div className="pt-options is-new"><OptionCard icon="new-transfer" title="ახალი გადარიცხვა" onClick={() => go('how')} /></div>
      <People />
    </Screen>
  );
}
