import { CodeSheet } from '../parts/CodeSheet';
import type { ScreenProps } from '../types';
import type { State } from './state';

/** Figma shows this over another loan's summary. Here it opens over the screen that asks for it. */
export function Code({ state, set, go, back, live }: ScreenProps<State>) {
  return (
    <CodeSheet
      title="ოპერაციის დადასტურება"
      heading="შეიყვანე ერთჯერადი კოდი"
      text="რომელიც გამოგზავნილია ნომერზე:"
      resend="თავიდან გაგზავნა"
      value={state.code}
      onChange={code => set({ code })}
      onConfirm={() => go(state.code === '0000' ? 'error' : 'success')}
      onClose={back}
      live={live}
    />
  );
}
