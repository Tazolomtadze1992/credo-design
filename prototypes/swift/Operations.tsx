import { Button, ListRow, PageHeader, Tile, type Tint } from '@/system';
import { MainTabs } from '../MainTabs';
import { People } from '../parts/People';
import { SectionTitle } from '../parts/SectionTitle';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

const operations = [
  ['arrow-outward', 'success', 'ყველა გადარიცხვა'],
  ['mobile', 'secondary', 'მობილურის შევსება'],
  ['utilities', 'primary', 'კომუნალური გადახდები'],
  ['receipt', 'warning', 'სხვა გადახდები'],
  ['budget', 'info', 'საბიუჯეტო გადასახადი'],
  ['send', 'warning', 'გზავნილები'],
  ['exchange', 'success', 'ვალუტის გადაცვლა'],
  ['globe', 'primary', 'საერთაშორისო გადარიცხვა'],
  ['cash-out', 'secondary', 'კონსულთან განაღდება'],
] as const satisfies readonly (readonly [string, Tint, string])[];

const recent = [
  ['logo-tesla-auto-motoros.png', 'Tesla auto motoros', '21 ოქტ, 2023 - 22:00', '-45.00₾'],
  ['logo-xiaomi.svg', 'Xiaomi Georgia', '21 ოქტ, 2023 - 21:00', '45.00₾'],
  ['photo-irakli.png', 'Irakli Mamiseishvili', '21 ოქტ, 2023 - 21:00', '128.00₾'],
  ['logo-wendys.svg', 'Wendys Georgia', '21 ოქტ, 2023 - 21:00', '-42.50₾'],
  ['logo-mcdonalds-mark.svg', 'Mcdonald Georgia', '21 ოქტ, 2023 - 21:00', '-45.00₾'],
];

export function Operations({ go }: ScreenProps<State>) {
  return (
    <Screen
      className="pt-grey pt-operations"
      nav={<PageHeader variant="large" title="ფულადი ოპერაციები" actions={[{ icon: 'search', label: 'ძებნა' }]} />}
      footer={<MainTabs value="operations" go={go} has={['operations']} />}
    >
      <div className="pt-stack">
        <People />
        <section className="pt-card pt-grid">
          {operations.map(([icon, tint, label]) => <Tile key={label} tint={tint} icon={icon} title={label} onClick={icon === 'globe' ? () => go('hub') : undefined} />)}
        </section>
        <section className="pt-card pt-list pt-recent">
          <SectionTitle>ბოლო ოპერაციები</SectionTitle>
          <span className="pt-date">26 ოქტ, 2022</span>
          {recent.map(([logo, title, when, amount]) => (
            <ListRow
              key={title}
              size="large"
              start={<span className={`pt-logo is-${logo.split(/[-.]/)[1]}`}><img src={`/prototypes/${logo}`} alt="" /><img className="pt-logo__star" src="/prototypes/badge-star-16.svg" alt="" /></span>}
              title={title}
              description={when}
              amount={amount}
              amountTone={amount.startsWith('-') ? undefined : 'success'}
            />
          ))}
          <Button variant="secondary" size="medium">ყველა ტრანზაქცია</Button>
        </section>
      </div>
    </Screen>
  );
}
