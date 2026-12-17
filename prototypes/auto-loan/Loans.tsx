import { OptionCard, PageHeader } from '@/system';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

const loans = [
  ['wallet', 'სესხი ციფრულად'],
  ['car', 'ავტო სესხი'],
  ['student', 'სტუდენტური სესხი'],
  ['rocket', 'სტარტაპ სესხი'],
  ['house', 'იპოთეკური სესხი'],
  ['credit-history', 'საკრედიტო ისტორიის გასაუმჯობესებელი სესხი'],
] as const;

export function Loans({ go, back }: ScreenProps<State>) {
  return (
    <Screen nav={<PageHeader variant="page" title="სესხები" onBack={back} />}>
      <div className="pt-options">
        {loans.map(([icon, title]) => <OptionCard key={icon} tint="info" icon={icon} title={title} onClick={icon === 'car' ? () => go('auto-loans') : undefined} />)}
      </div>
    </Screen>
  );
}
