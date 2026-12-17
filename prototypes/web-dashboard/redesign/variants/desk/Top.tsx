import { useRef, useState } from 'react';
import type { Customer } from '../../data';
import { hiddenMoney, money } from '../../format';
import { MoveMoney, type MoveStart } from '../../parts/MoveMoney';
import { Pop } from '../../parts/Pop';
import { useDismiss } from '../../parts/useDismiss';
import { Line } from '../../ui';

/** Cool points are the customer's, like a status, so they sit beside the name. What they are worth is in the card. */
function Points({ points, hidden }: { points: number; hidden: boolean }) {
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLButtonElement>(null);
  useDismiss(pill, open, () => setOpen(false));
  const coin = (size: number) => <img src="/prototypes/dashboard/loyalty-logo.svg" alt="" width={size} height={size} />;
  return (
    <div className="desk-points">
      <button ref={pill} type="button" className="rd-pill" aria-expanded={open} onClick={() => setOpen(!open)}>
        {coin(22)}<span className="desk-sr">Cool-ები</span>
        {hidden ? <span aria-label="დამალულია">{hiddenMoney}</span> : String(points).replace(/\B(?=(\d{3})+$)/g, ' ')}
      </button>
      <Pop open={open}>
        <button type="button">
          {coin(40)}
          <span><b>Cool-ები</b><small>{hidden ? hiddenMoney : money(points / 100)}</small></span>
          <Line name="right" size={16} />
        </button>
      </Pop>
    </div>
  );
}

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
