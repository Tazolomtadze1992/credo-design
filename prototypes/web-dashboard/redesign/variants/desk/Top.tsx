import { useRef, useState } from 'react';
import type { Customer } from '../../data';
import { hiddenMoney } from '../../format';
import { MoveMoney, type MoveStart } from '../../parts/MoveMoney';
import { Pop } from '../../parts/Pop';
import { useDismiss } from '../../parts/useDismiss';
import { Line } from '../../ui';

/** Cool points: the coin and how many. It is the way to their page, so nothing opens under it. */
const Points = ({ points, hidden }: { points: number; hidden: boolean }) => (
  <button type="button" className="rd-pill desk-points" title="Cool-ები">
    <img src="/prototypes/dashboard/loyalty-logo.svg" alt="" width={22} height={22} /><span className="desk-sr">Cool-ები</span>
    {hidden ? <span aria-label="დამალულია">{hiddenMoney}</span> : String(points).replace(/\B(?=(\d{3})+$)/g, ' ')}
  </button>
);

/** Who is signed in, and the one button that moves money: people, bills and top-ups are all in its card. */
export function Top({ customer, hidden, start, me }: { customer: Customer; hidden: boolean; start: MoveStart; /** The customer's photo and name here, not at the bottom of the rail. */ me: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useDismiss(button, open, () => setOpen(false));
  return (
    <header className="desk-top">
      <div className="desk-who">
        {me ? (
          <button type="button" className="desk-person">
            <img src="/prototypes/photo-giorgi-profile.png" alt="" width={22} height={22} />
            <span>{customer.name}</span>
            <Line name="down" size={16} />
          </button>
        ) : null}
        <Points points={customer.points} hidden={hidden} />
      </div>
      <div className="desk-actions">
        <button ref={button} type="button" className="rd-pill" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}>
          გადარიცხვა<Line name="down" size={16} />
        </button>
        <Pop open={open} role="dialog" aria-label="ფულის გადარიცხვა">
          <MoveMoney customer={customer} hidden={hidden} start={start} />
        </Pop>
      </div>
    </header>
  );
}
