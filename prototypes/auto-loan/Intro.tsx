import { Badge, Button } from '@/system';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import { LoanBar } from './LoanBar';
import type { State } from './state';

/** The illustration as Figma exports it: seven layers with their place on it. */
const layers = [
  ['background-complete', 0, 0],
  ['shadow', 26.55, 165.29],
  ['character', 165.48, 83.55],
  ['clipboard', 99.23, 25.73],
  ['stamp', 145.18, 91.66],
  ['keys', 72.92, 57.49],
  ['car', 34.65, 105.4],
] as const;

export function Intro({ go, back }: ScreenProps<State>) {
  return (
    <Screen className="pt-intro" nav={<LoanBar step={1} onBack={back} />} footer={<Button fullWidth onClick={() => go('amount')}>გაგრძელება</Button>}>
      <h2>ავტო სესხი</h2>
      <div className="pt-picture" aria-hidden="true">
        {layers.map(([name, left, top]) => <img key={name} src={`/prototypes/illus-carfinance-${name}.svg`} alt="" style={{ left, top }} />)}
      </div>
      <p>თუ გსურს ახალი ავტომობილის შეძენა ან თანხის მიღება არსებულის უზრუნველყოფით მიზნის მიღწევაში კრედო ბანკის ავტო სესხი დაგეხმარება. თანხის მიღება შესაძლებელია შემოსავლის დადასტურების გარეშე და რაც მთავარია მანქანის მართვის უფლებით კვლავაც ისარგებლებ</p>
      <Badge variant="outline" icon="sparkles">პრომოკოდი</Badge>
    </Screen>
  );
}
