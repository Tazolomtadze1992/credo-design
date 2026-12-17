import { CodeSheet } from '../parts/CodeSheet';
import type { ScreenProps } from '../types';
import type { State } from './state';

export function Code({ state, set, go, back, live }: ScreenProps<State>) {
  return (
    <CodeSheet
      large
      title="დადასტურება"
      heading="გთხოვ, შეიყვანო ერთჯერადი კოდი"
      text="რომელიც გამოგეგზავნა ნომერზე:"
      resend="ახალი კოდი"
      value={state.code}
      onChange={code => set({ code })}
      onConfirm={() => go('processing')}
      onClose={back}
      live={live}
    />
  );
}
