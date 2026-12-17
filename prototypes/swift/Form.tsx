'use client';

import { useState } from 'react';
import { Button, PageHeader, Radio, SelectCard, TextField } from '@/system';
import { SelectField } from '../parts/SelectField';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { countries, flag, type State } from './state';

const EMPTY = 'შეავსე ეს ველი';

export function Form({ state, set, go, back }: ScreenProps<State>) {
  const [checked, setChecked] = useState(false);
  const error = (key: 'account' | 'name' | 'country' | 'city' | 'bankCode' | 'address' | 'midCountry' | 'midCode') => (checked && !state[key] ? EMPTY : undefined);
  const text = (key: 'account' | 'name' | 'city' | 'address', label: string) => <TextField label={label} value={state[key]} error={error(key)} onChange={value => set({ [key]: value })} />;

  const next = () => {
    const { account, name, country, city, bankCode, address, viaBank, midCountry, midCode } = state;
    const done = [account, name, country, city, bankCode, address].every(Boolean) && (!viaBank || (midCountry && midCode));
    if (done) go('details');
    else setChecked(true);
  };

  return (
    <Screen className="pt-form" nav={<PageHeader variant="page" title="სტანდარტული საერთაშორისო გადარიცხვა" onBack={back} />}>
      <fieldset className="pt-currency">
        <legend>აირჩიე ვალუტა:</legend>
        {['EUR', 'USD'].map(currency => <SelectCard key={currency} name="currency" value={currency} title={currency} radio="start" checked={state.currency === currency} onChange={value => set({ currency: value })} />)}
      </fieldset>
      {text('account', 'მიმღების ანგარიში')}
      {text('name', 'მიმღების სახელი და გვარი/ იურიდიული პირის დასახელება')}
      <SelectField quiet label="მიმღები ბანკის ქვეყანა" value={state.country} options={Object.keys(countries)} flag={flag(state.country, 40)} error={error('country')} onChange={country => set({ country, bankCode: '', bank: '' })} />
      {text('city', 'ქალაქი')}
      <SelectField quiet label="მიმღები ბანკის კოდი" value={state.bankCode} options={state.country ? [countries[state.country].code] : []} disabled={!state.country} error={error('bankCode')} onChange={bankCode => set({ bankCode, bank: countries[state.country].bank })} />
      <TextField label="მიმღები ბანკის დასახელება" value={state.bank} disabled={!state.bank} />
      {text('address', 'მიმღების მისამართი')}

      {/* Drawn as a radio in Figma, but it turns on and off like a checkbox. */}
      <div className="pt-toggle" onClick={event => { event.preventDefault(); set({ viaBank: !state.viaBank }); }}>
        <Radio label="შუამავალ ბანკს გამოვიყენებ" checked={state.viaBank} />
      </div>

      {state.viaBank ? (
        <>
          <SelectField quiet label="შუამავალი ბანკის ქვეყანა" value={state.midCountry} options={Object.keys(countries)} flag={flag(state.midCountry, 40)} error={error('midCountry')} onChange={midCountry => set({ midCountry, midCode: '', midBank: '' })} />
          <SelectField quiet label="შუამავალი ბანკის კოდი" value={state.midCode} options={state.midCountry ? [countries[state.midCountry].code] : []} disabled={!state.midCountry} error={error('midCode')} onChange={midCode => set({ midCode, midBank: countries[state.midCountry].bank })} />
          <TextField label="შუამავალი ბანკის დასახელება" value={state.midBank} disabled={!state.midBank} />
        </>
      ) : null}
      <Button fullWidth onClick={next}>გაგრძელება</Button>
    </Screen>
  );
}
