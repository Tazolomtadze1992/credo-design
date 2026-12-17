import { OptionCard, PageHeader } from '@/system';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

const kinds = [
  ['car', 'ახალი ავტომობილის შეძენა', 'ავტოსალონებიდან და ცენტრებიდან შესაძენად'],
  ['car-front', 'მეორადი ავტომობილის შეძენა', 'კერძო პირისგან, ბაზრობაზე ან იმპორტისთვის'],
  ['car-front', 'ავტოლომბარდი', 'არსებული ავტომობილით თანხის მიღება'],
] as const;

export function AutoLoans({ go, back }: ScreenProps<State>) {
  return (
    <Screen nav={<PageHeader variant="page" title="ავტო სესხები" onBack={back} />}>
      <div className="pt-options is-loose">
        {kinds.map(([icon, title, text]) => <OptionCard key={title} tint="info" icon={icon} title={title} description={text} onClick={() => go('intro')} />)}
      </div>
    </Screen>
  );
}
