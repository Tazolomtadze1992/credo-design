'use client';

import { useState } from 'react';
import { AmountInput, Button, Message } from '@/system';
import { cleanAmount } from '@/system/lib/cleanAmount';
import { Keypad } from '../Keypad';
import { MonthPicker } from '../parts/MonthPicker';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { LoanBar } from './LoanBar';
import type { State } from './state';

export function Amount({ state, set, go, back }: ScreenProps<State>) {
  const [refused, setRefused] = useState(false);
  const amount = Number(state.amount);
  const change = (text: string) => {
    setRefused(false);
    set({ amount: cleanAmount(text) });
  };
  const next = () => (amount >= 500 && amount <= 20000 ? go('terms') : setRefused(true));
  return (
    <Screen
      className="pt-amount"
      nav={<LoanBar step={3} onBack={back} />}
      footer={(
        <>
          <Button fullWidth onClick={next}>გაგრძელება</Button>
          {state.typing ? <Keypad decimal onKey={key => change(state.amount + key)} onDelete={() => change(state.amount.slice(0, -1))} /> : null}
        </>
      )}
    >
      <div onFocus={() => set({ typing: true })} onBlur={() => set({ typing: false })}>
        <AmountInput value={state.amount} onChange={change} helper="500 ₾-დან 20,000 ₾-მდე" error={refused} />
      </div>
      <span className="pt-label">აირჩიე ვადა</span>
      <MonthPicker value={state.months} onChange={months => set({ months })} />
      {state.typing ? null : (
        <div className="pt-pad">
          <Message>სესხის საბოლოო პირობები (საპროცენტო განაკვეთი და თანამონაწილეობა) დამოკიდებულია შენ მიერ არჩეულ ავტოსალონზე. განაცხადის შევსების შემდეგ, შემოგთავაზებთ შენზე მორგებულ საუკეთესო პირობებს</Message>
        </div>
      )}
    </Screen>
  );
}
