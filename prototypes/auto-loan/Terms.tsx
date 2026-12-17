import { Button, Checkbox } from '@/system';
import { SectionTitle } from '../parts/SectionTitle';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { LoanBar } from './LoanBar';
import type { State } from './state';

const consents = [
  'თანხმობა მონაცემების დამუშავების თაობაზე',
  'თანხმობა შსს-ს მონაცემების დამუშავებაზე',
  'თანხმობა საგადასახადო დავალიანების მონაცემების დამუშავებაზე თაობაზე',
  'თანხმობა მოვალეთა რეესტრის მონაცემების დამუშავებაზე',
  'თანხმობა შემოსავლების შესახებ ინფორმაციის გამოთხოვაზე შემოსავლების სამსახურიდან',
  'თანხმობა საკრედიტო ბიუროში მონაცემების დამუშავებაზე შემდგომი შეთავაზებების დამუშავებაზე',
  'თანხმობა ფულადი გზავნილების გადამოწმებაზე კრედიტინფოდან',
];
const OPTIONAL = consents.length - 1;

export function Terms({ state, set, go, back }: ScreenProps<State>) {
  const agreed = state.consents.every((on, index) => on || index === OPTIONAL);
  return (
    <Screen
      className="pt-terms"
      nav={<LoanBar title="ავტო ლომბარდი" step={8} onBack={back} />}
      footer={(
        <>
          {consents.map((label, index) => (
            <Checkbox
              key={label}
              label={label}
              description={index === OPTIONAL ? '(არასავალდებულო)' : undefined}
              checked={state.consents[index]}
              onChange={on => set({ consents: state.consents.map((was, position) => (position === index ? on : was)) })}
            />
          ))}
          <Button fullWidth disabled={!agreed} onClick={() => { set({ code: '' }); go('code'); }}>გაგზავნა</Button>
        </>
      )}
    >
      <SectionTitle>წესები და პირობები</SectionTitle>
      <p>საიტი იყენებს Lorem Ipsum-ს, როგორც დროებით ტექსტს წყობის შესავსებად; Lorem Ipsum-ის ძიებისას კი საძიებო სისტემები ბევრ დაუმთავრებელ გვერდს გვაჩვენებენ. წლების განმავლობაში ამ ტექსტის მრავალი ვერსია გამოჩნდა, ზოგიც შემთხვევით</p>
      <p>შეცდომით, ზოგიერთი განზრახ, ხუმრობით. ვებსაიტი იყენებს Lorem Ipsum-ს, როგორც დროებით ტექსტს სტეკის შესავსებად; Lorem Ipsum-ის ძიებისას კი საძიებო სისტემები ბევრ დაუმთავრებელ გვერდს გვაჩვენებენ.</p>
    </Screen>
  );
}
