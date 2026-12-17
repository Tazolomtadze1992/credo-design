import { Button, TextLink, type Tint } from '@/system';
import { MainTabs } from '../MainTabs';
import { ProductTile } from '../parts/ProductTile';
import { Screen } from '../Screen';
import type { ScreenProps } from '../types';
import type { State } from './state';

const products = [
  ['accounts', 'secondary', 'ანგარიშები და ბარათები', '5,752.00 ₾'],
  ['safe', 'success', 'ანაბრები', '55,752.00 ₾'],
  ['money', 'info', 'სესხები და განვადებები', '1,752.00 ₾'],
  ['credit-card', 'warning', 'საკრედიტო ბარათი', '2,752.00 ₾'],
  ['insurance', 'success', 'დაზღვევები', '400.00 ₾'],
  ['installment-limit', 'info', 'განვადების ლიმიტი', '2,456.00 ₾'],
] as const satisfies readonly (readonly [string, Tint, string, string])[];

export function Products({ go }: ScreenProps<State>) {
  const request = () => go('loans');
  return (
    <Screen
      className="pt-grey"
      nav={<div className="pt-titlebar"><h1>პროდუქტები</h1><TextLink size="small" iconStart="add" onClick={request}>დამატება</TextLink></div>}
      footer={<MainTabs value="products" go={go} has={['home', 'products']} />}
    >
      <div className="pt-tiles">
        {products.map(([icon, tint, label, amount]) => <ProductTile key={label} icon={icon} tint={tint} label={label} amount={amount} onClick={icon === 'money' ? request : undefined} />)}
      </div>
      <div className="pt-pad pt-tiles__more"><Button variant="secondary" size="medium" fullWidth iconEnd="add" onClick={request}>ახალი პროდუქტის მოთხოვნა</Button></div>
    </Screen>
  );
}
