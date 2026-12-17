import { useId, useRef, useState, type CSSProperties } from 'react';
import type { Account, AccountKind, Balance, Customer } from '../../data';
import { dayShort, money, percent } from '../../format';
import { Pop } from '../../parts/Pop';
import { useDismiss } from '../../parts/useDismiss';
import { Line, Money } from '../../ui';

const names: Record<AccountKind, string> = { card: 'ბარათი', savings: 'დანაზოგი', deposit: 'ანაბარი', loan: 'სესხი' };
const several: Record<AccountKind, string> = { card: 'ბარათები', savings: 'დანაზოგები', deposit: 'ანაბრები', loan: 'სესხები' };

/** What shares a container. Three: what I can spend, what I have put away, what I owe. Four: each kind alone. */
export type Containers = 3 | 4;
const groupings: Record<Containers, AccountKind[][]> = { 3: [['card'], ['savings', 'deposit'], ['loan']], 4: [['card'], ['savings'], ['deposit'], ['loan']] };

/** What each product adds under its amount: the thing a customer would ask about it. */
function Detail({ account, customer, hidden }: { account: Account; customer: Customer; hidden: boolean }) {
  if (account.kind === 'card') {
    // Every currency the card has, the empty ones too, so the line is there for each card.
    return <Side balances={account.balances.slice(1)} hidden={hidden} />;
  }
  if (account.kind === 'savings') {
    const added = customer.transactions.find(row => row.category === 'saving');
    return added ? <><span className="desk-in"><Money amount={-added.amount} hidden={hidden} plus /></span> · {dayShort(added.date)}</> : null;
  }
  if (account.kind === 'deposit') return account.rate ? <>წლიური {percent(account.rate)}</> : null;
  return account.next ? <><Money amount={account.next.amount} hidden={hidden} /> · {dayShort(account.next.date)}</> : null;
}

const faces = { dark: '/prototypes/dashboard/card.png', letters: '/prototypes/dashboard/card-letters.webp', gold: null };

/** The card itself, small. */
function CardPicture({ account: { face = 'dark' } }: { account: Account }) {
  return <span className="desk-card" data-face={face} aria-hidden="true">{faces[face] ? <img src={faces[face]} alt="" /> : null}<img src="/prototypes/card-mastercard-mark.svg" alt="" /></span>;
}

const CAP = 2.5 / (2 * Math.PI * 7.5); // how much of the ring its two round ends add: one line's width

/** The corner says which product it is. The loan's ring is how much of it is paid. */
function Corner({ account, hidden }: { account: Account; hidden: boolean }) {
  if (account.kind === 'card') return <CardPicture account={account} />;
  if (account.kind === 'savings') return <span className="desk-corner" data-kind="savings"><Line name="piggy" /></span>;
  if (account.kind === 'deposit') return <span className="desk-corner" data-kind="deposit"><Line name="percent" /></span>;
  const paid = account.borrowed ? 1 - account.balances[0].amount / account.borrowed : 0;
  return (
    <svg className="desk-ring" width={20} height={20} viewBox="0 0 20 20" role="img" aria-label={hidden || !account.borrowed ? 'დაფარული ნაწილი' : `დაფარულია ${money(account.borrowed - account.balances[0].amount)}, ${money(account.borrowed)}-დან`}>
      <circle cx={10} cy={10} r={7.5} />
      {/* The round ends are part of what is paid, so the ring never says more than it is. */}
      {paid > 0 ? <circle cx={10} cy={10} r={7.5} pathLength={1} strokeDasharray={`${Math.max(0.001, paid - CAP)} 2`} strokeDashoffset={-CAP / 2} /> : null}
    </svg>
  );
}

const Side = ({ balances, hidden }: { balances: Balance[]; hidden: boolean }) => (
  <>{balances.map((balance, index) => <span key={balance.currency}>{index ? ' · ' : ''}<Money amount={balance.amount} currency={balance.currency} hidden={hidden} /></span>)}</>
);

/** One account only: its amount is the big figure already, so it is a row that says which card it is. */
function Alone({ account }: { account: Account }) {
  return (
    <button type="button" className="rd-glass rd-glass--on desk-alone">
      <span className="desk-art" aria-hidden="true"><img src="/prototypes/dashboard/card.png" alt="" /><img src="/prototypes/card-mastercard-mark.svg" alt="" /></span>
      <span><b>{account.name}</b><small>••&nbsp;{account.tail}</small></span>
      <span className="desk-go"><Line name="right" size={16} /></span>
    </button>
  );
}

/** Added up currency by currency, lari first. Nothing is converted, so every figure is one the customer can find again in the list. */
function together(accounts: Account[]): Balance[] {
  const sums = new Map<Balance['currency'], number>();
  for (const { currency, amount } of accounts.flatMap(account => account.balances)) sums.set(currency, (sums.get(currency) ?? 0) + amount);
  return [...sums].map(([currency, amount]) => ({ currency, amount })).filter(balance => balance.amount > 0).sort((a, b) => Number(b.currency === 'GEL') - Number(a.currency === 'GEL'));
}

/** One product of a kind: the container is that product. */
function Single({ account, customer, hidden }: { account: Account; customer: Customer; hidden: boolean }) {
  const [main] = account.balances;
  return (
    <button type="button" className="rd-glass rd-glass--on desk-tile" title={account.name}>
      <span className="desk-tile-top"><span><b>{names[account.kind]}</b> <small>{account.tail}</small></span><Corner account={account} hidden={hidden} /></span>
      <span className="desk-tile-amount"><Money amount={main.amount} currency={main.currency} hidden={hidden} /></span>
      <span className="desk-tile-detail"><Detail account={account} customer={customer} hidden={hidden} /></span>
    </button>
  );
}

/** What a product is called in the list, without the word its tile already says: Digital, Gold, სამომხმარებლო. Two deposits differ by their rate. */
const short = ({ kind, name }: Account) => (kind === 'card' ? name.split(' ').at(-1) : kind === 'loan' ? name.replace(/ სესხი$/, '') : names[kind]);

/** A row of the floating card: at least this high, more when the text is set bigger. Then what goes round the rows: the card's edges, the gap to the tile and some air at the window's edge. */
const ROW = 44;
const PAD = 12;
const TEXT = 20;
const EDGES = 16 + 8 + 16;

/** Several of a kind: how many, and each one in a floating card. Cards show one at a time, and the list picks which.
    The others are added up; for loans the line under the sum is the next payment of all. */
function Several({ accounts, customer, hidden, open, onOpen }: { accounts: Account[]; customer: Customer; hidden: boolean; open: boolean; onOpen: (open: boolean) => void }) {
  const id = useId();
  const tile = useRef<HTMLButtonElement>(null);
  const { kind } = accounts[0];
  const title = accounts.every(account => account.kind === kind) ? several[kind] : names.savings;
  const [picked, setPicked] = useState(accounts[0].id);
  const shown = kind === 'card' ? accounts.find(account => account.id === picked) ?? accounts[0] : null;
  const [main = { currency: 'GEL' as const, amount: 0 }, ...others] = together(accounts);
  const next = accounts.flatMap(account => account.next ?? []).sort((a, b) => a.date.localeCompare(b.date))[0];
  const sum = (pick: (account: Account) => number) => accounts.reduce((total, account) => total + pick(account), 0);
  const whole: Account = shown ?? { ...accounts[0], balances: [main], borrowed: sum(account => account.borrowed ?? 0) };

  useDismiss(tile, open, () => onOpen(false));
  /* Near the bottom of the window the card opens over its tile, so the page stays where it is. */
  const [up, setUp] = useState(false);
  const press = () => {
    const { top, bottom } = tile.current!.getBoundingClientRect();
    const scale = parseFloat(getComputedStyle(tile.current!).getPropertyValue('--rd-scale')) || 1;
    const needs = accounts.length * Math.max(ROW, PAD + TEXT * scale) + EDGES;
    const below = window.innerHeight - bottom;
    if (!open) setUp(below < needs && top > below);
    onOpen(!open);
  };

  return (
    <>
      <button ref={tile} type="button" className="rd-glass rd-glass--on desk-tile" aria-expanded={open} aria-controls={open ? id : undefined} title={shown ? `${shown.name} •• ${shown.tail}` : undefined} onClick={press}>
        <span className="desk-tile-top"><span><b>{title}</b> <small>{accounts.length}</small><Line name="down" size={14} /></span><Corner account={whole} hidden={hidden} /></span>
        {shown ? (
          <span className="desk-tile-shown">
            <span className="desk-sr">{shown.name}, {shown.tail}</span>
            <span className="desk-tile-amount"><Money amount={shown.balances[0].amount} currency={shown.balances[0].currency} hidden={hidden} /></span>
            <span className="desk-tile-detail"><Detail account={shown} customer={customer} hidden={hidden} /></span>
          </span>
        ) : (
          <>
            <span className="desk-tile-amount"><Money amount={main.amount} currency={main.currency} hidden={hidden} /></span>
            <span className="desk-tile-detail">{kind === 'loan' && next ? <><Money amount={next.amount} hidden={hidden} /> · {dayShort(next.date)}</> : <Side balances={others} hidden={hidden} />}</span>
          </>
        )}
      </button>
      <Pop open={open} up={up} id={id} className="desk-each">
        <ul>
          {accounts.map(account => (
            <li key={account.id}>
              <button type="button" title={account.name} aria-pressed={shown ? account === shown : undefined} onClick={shown ? () => { setPicked(account.id); onOpen(false); tile.current?.focus(); } : undefined}>
                {/* Only where the picture tells them apart: which card, how much of the loan is paid. */}
                {kind === 'savings' || kind === 'deposit' ? null : <span className="desk-each-mark"><Corner account={account} hidden={hidden} /></span>}
                <span>{short(account)}<small>{kind === 'loan' ? null : account.rate ? percent(account.rate) : account.tail}</small>{account === shown ? <Line name="check" size={14} /> : null}</span>
                <b><Money amount={account.balances[0].amount} currency={account.balances[0].currency} hidden={hidden} /></b>
              </button>
            </li>
          ))}
        </ul>
      </Pop>
    </>
  );
}

/** One glass container for each group of products. */
export function Products({ customer, hidden, containers }: { customer: Customer; hidden: boolean; containers: Containers }) {
  const { accounts } = customer;
  const [open, setOpen] = useState<AccountKind | null>(null);
  const kinds = groupings[containers].map(kinds => accounts.filter(account => kinds.includes(account.kind))).filter(group => group.length);
  return (
    <section aria-labelledby="desk-accounts">
      <header className="rd-head">
        <h2 id="desk-accounts" className="rd-title">ანგარიშები და ბარათები</h2>
        <button type="button" className="rd-all" aria-label="ყველა ანგარიში და ბარათი">ყველა<Line name="right" size={16} /></button>
      </header>
      <div className="desk-products">
        {accounts.length === 1 ? <Alone account={accounts[0]} /> : <ul className="desk-tiles" style={{ '--kinds': kinds.length } as CSSProperties}>
          {kinds.map(group => (
            <li key={group[0].kind}>
              {group.length === 1
                ? <Single account={group[0]} customer={customer} hidden={hidden} />
                : <Several accounts={group} customer={customer} hidden={hidden} open={open === group[0].kind} onOpen={on => setOpen(now => (on ? group[0].kind : now === group[0].kind ? null : now))} />}
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
