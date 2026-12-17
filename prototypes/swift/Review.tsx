import { AccountField, Button, Checkbox, Message, PageHeader } from '@/system';
import { DetailRow } from '../parts/DetailRow';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { FEE, flag, signOf, type State } from './state';

const cardArt = <span className="pt-cardart"><span><img src="/prototypes/card-mastercard-mark.svg" width={3.575} height={2.208} alt="" /></span></span>;

export function Review({ state, set, go, back }: ScreenProps<State>) {
  const rows = [
    ['მიმღები ბანკის ქვეყანა', state.country, flag(state.country, 32)],
    ['მიმღების ანგარიში', state.account],
    ['მიმღების სახელი და გვარი/ იურიდიული პირის დასახელება', state.name],
    ['ქალაქი', state.city],
    ['მიმღები ბანკის კოდი', state.bankCode],
    ['მიმღები ბანკის დასახელება', state.bank],
    ['მიმღების მისამართი', state.address],
    ...(state.viaBank ? [
      ['შუამავალი ბანკის ქვეყანა', state.midCountry, flag(state.midCountry, 32)],
      ['შუამავალი ბანკის კოდი', state.midCode],
      ['შუამავალი ბანკის დასახელება', state.midBank],
    ] : []),
    ['მიმღები კლიენტის ტიპი', state.clientType],
    ['გადასარიცხი თანხა', `${state.amount} ${state.currency}`],
    ['საკომისიო', state.fee],
    ['დანიშნულება', state.purpose],
  ] as [string, string, string?][];
  const total = (Number(state.amount) + FEE).toFixed(2);
  return (
    <Screen className="pt-form pt-review" nav={<PageHeader variant="page" title="სტანდარტული საერთაშორისო გადარიცხვა" onBack={back} />}>
      <h2>გადარიცხვის დეტალები</h2>
      <div className="pt-details">
        {rows.map(([label, value, image], index) => <DetailRow key={label} label={label} value={value} flag={image} last={index === rows.length - 1} />)}
      </div>
      <Message>საბანკო დღეებში 13:30-მდე გადარიცხული თანხა ადრესატთან აისახება იმავე დღეს, ხოლო 13:30-ის შემდგომ გადარიცხული თანხა - მომდევნო საბანკო დღეს. არასაბანკო დღეები: შაბათ-კვირა, კანონმდებლობით დადგენილი უქმე დღეები</Message>
      <Checkbox label="გაქვს პრომო კოდი?" checked={state.promo} onChange={promo => set({ promo })} />
      <AccountField value={{ title: 'MasterCard Standard', amount: '10,000,117.00 $', media: cardArt }} />
      <Button fullWidth onClick={() => { set({ code: '' }); go('code'); }}>{`გადახდა (${total}${signOf(state.currency)})`}</Button>
    </Screen>
  );
}
