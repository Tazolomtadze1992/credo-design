'use client';

import { useState } from 'react';
import { Button, Icon, PageHeader, Radio, TextField } from '@/system';
import { cleanAmount } from '@/system/lib/cleanAmount';
import { FileUpload } from '../parts/FileUpload';
import { SelectField } from '../parts/SelectField';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { FEE, signOf, type State } from './state';

export function Details({ state, set, go, back }: ScreenProps<State>) {
  const [checked, setChecked] = useState(false);
  const sign = signOf(state.currency);
  const hasAmount = Number(state.amount) > 0;
  const next = () => {
    if (!hasAmount) { setChecked(true); return; }
    set({ amount: Number(state.amount).toFixed(2) });
    go('review');
  };
  return (
    <Screen className="pt-form" nav={<PageHeader variant="page" title="სტანდარტული საერთაშორისო გადარიცხვა" onBack={back} />} footer={<Button fullWidth onClick={next}>გაგრძელება</Button>}>
      <SelectField label="აირჩიე მიმღები კლიენტის ტიპი" value={state.clientType} options={['ფიზიკური პირი', 'იურიდიული პირი']} onChange={clientType => set({ clientType })} />
      <FileUpload files={state.files} onChange={files => set({ files })} />
      <TextField
        label="გადასარიცხი თანხა"
        value={state.amount}
        inputMode="decimal"
        iconEnd={state.currency === 'USD' ? 'dollar' : <b>{sign}</b>}
        helper={hasAmount ? `${FEE.toFixed(2)} ${sign} საკომისიო` : undefined}
        error={checked && !hasAmount ? 'შეიყვანე თანხა' : undefined}
        onChange={amount => set({ amount: cleanAmount(amount) })}
      />
      <fieldset className="pt-fees">
        <legend>აირჩიე საკომისიო:</legend>
        {['სტანდარტული', 'გარანტირებული'].map(fee => (
          <div key={fee}>
            <Radio name="fee" value={fee} label={fee} checked={state.fee === fee} onChange={value => set({ fee: value })} />
            <Icon name="info" size={24} />
          </div>
        ))}
      </fieldset>
      <TextField label="დანიშნულება" value={state.purpose} onChange={purpose => set({ purpose })} />
    </Screen>
  );
}
