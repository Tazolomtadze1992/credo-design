/* Sample data for the dashboard redesign. Every person, amount, account number and date is made up.
   Three customers, so a direction can't look good only because the numbers do:
   - `current`: the same account as on the copied page, 8,46 ₾ and fifteen transactions.
   - `fuller`: a customer with savings, a deposit, a loan, bills and everyday shopping.
   - `many`: the same customer with eight products: three cards, two deposits, two loans. */

export type Currency = 'GEL' | 'USD' | 'EUR' | 'RUB';
export type Balance = { currency: Currency; amount: number };

export type AccountKind = 'card' | 'savings' | 'deposit' | 'loan';
export type Account = {
  id: string;
  kind: AccountKind;
  name: string;
  /** Last four digits. */
  tail: string;
  /** The first one is the main currency. For a loan: what is left to pay. */
  balances: Balance[];
  /** Card: which picture it has. The first one is the bank's own for this card; `letters` is the friend card's; `gold` is made up. */
  face?: 'dark' | 'letters' | 'gold';
  /** Deposit: yearly interest, in percent. */
  rate?: number;
  /** Loan: what was borrowed, and the next payment. */
  borrowed?: number;
  next?: { amount: number; date: string };
};

export type Category = 'transfer' | 'food' | 'transport' | 'home' | 'health' | 'fun' | 'shopping' | 'fee' | 'income' | 'saving' | 'loan';
/** `mark`: a logo that comes as a disc and a mark, in two files. */
export type Logo = { src: string; mark?: string };
export type Transaction = {
  id: string;
  /** 2026-12-15 */
  date: string;
  /** 15:42 */
  time: string;
  /** Short and readable: who or what. */
  title: string;
  /** The bank's own line, for the details. */
  raw: string;
  category: Category;
  /** In lari. Below zero: money out. */
  amount: number;
  /** A file in public/prototypes, only where we have the real one. */
  logo?: Logo;
};

export type Upcoming = { id: string; title: string; date: string; amount: number; kind: 'bill' | 'loan' | 'subscription' | 'income'; logo?: Logo };
export type Template = { id: string; name: string; kind: 'person' | 'bill' | 'phone'; photo?: string; last: number };
export type Rate = { currency: Currency; name: string; flag: string; official: number; buy: number; sell: number };
/** `colour`: what the picture fades into. Taken from its own edge. */
/** `line` and `action` are proposed words: the live page shows only the title on a picture. */
export type Story = { id: 'friend-card' | 'start-saving' | 'health-insurance'; title: string; line: string };

export type Customer = {
  name: string;
  accounts: Account[];
  /** Everything that isn't debt, in lari. */
  total: number;
  /** Cool points. 100 points = 1 ₾. */
  points: number;
  /** Newest first. All on the main card account. */
  transactions: Transaction[];
  /** Soonest first. */
  upcoming: Upcoming[];
  templates: Template[];
};

/** The day the page is "opened" on. Never use the real clock: server and browser would disagree. */
export const today = '2026-12-17';

export const categoryNames: Record<Category, string> = {
  transfer: 'გადარიცხვები', food: 'კვება', transport: 'ტრანსპორტი', home: 'სახლი', health: 'ჯანმრთელობა', fun: 'გართობა',
  shopping: 'შოპინგი', fee: 'საკომისიო', income: 'ჩარიცხვა', saving: 'დანაზოგი', loan: 'სესხი',
};

export const rates: Rate[] = [
  { currency: 'USD', name: 'აშშ დოლარი', flag: '/prototypes/dashboard/flag-us.svg', official: 2.5861, buy: 2.583, sell: 2.593 },
  { currency: 'EUR', name: 'ევრო', flag: '/prototypes/dashboard/flag-eu.svg', official: 2.7697, buy: 2.763, sell: 2.783 },
  { currency: 'RUB', name: 'რუბლი', flag: '/prototypes/dashboard/flag-ru.svg', official: 0.030923, buy: 0.0298, sell: 0.0318 },
];

export const stories: Story[] = [
  { id: 'friend-card', title: 'შენი მეგობარი ბარათი', line: 'მაღაზიაში, ონლაინ და მოგზაურობაში.' },
  { id: 'start-saving', title: 'დაიწყე დაგროვება!', line: 'გადადე ცოტ-ცოტა, როცა გინდა.' },
  { id: 'health-insurance', title: 'ჯანმრთელობის დაზღვევა', line: '„ვიტამინი“ 15%-ით იაფად, 31\u00a0დეკემბრამდე.' },
];

/** The nine places the sidebar leads to today. `icon` is a name in ../icons.ts. */
export const places = [
  { icon: 'home', label: 'მთავარი' },
  { icon: 'operations', label: 'ოპერაციები' },
  { icon: 'loyalty', label: 'ლოიალობა' },
  { icon: 'products', label: 'პროდუქტები' },
  { icon: 'transactions', label: 'ტრანზაქციები' },
  { icon: 'offers', label: 'შეთავაზებები' },
  { icon: 'locations', label: 'ლოკაციები' },
  { icon: 'rates', label: 'ვალუტის კურსები' },
  { icon: 'contact', label: 'კონტაქტი' },
] as const;

/** Real logos, by the name a row shows. A name that isn't here has no logo file. */
const logos: Record<string, Logo> = {
  'ნიკორა': { src: '/prototypes/dashboard/logos/nikora.png' },
  Wolt: { src: '/prototypes/dashboard/logos/wolt.png' },
  'McDonald’s': { src: '/prototypes/logo-mcdonalds-disc.svg', mark: '/prototypes/logo-mcdonalds-mark.svg' },
  Xiaomi: { src: '/prototypes/logo-xiaomi.svg' },
  Netflix: { src: '/prototypes/dashboard/logos/netflix.svg' },
  Spotify: { src: '/prototypes/dashboard/logos/spotify.svg' },
  'თელასი': { src: '/prototypes/logo-telasi.png' },
  'მაგთი': { src: '/prototypes/dashboard/logos/magti.png' },
  'სილქნეტი': { src: '/prototypes/dashboard/logos/silknet.svg' },
  'თბილისი ენერჯი': { src: '/prototypes/dashboard/logos/tbilisi-energy.png' },
};

/* ── The copied page's customer ─────────────────────────────────────────── */

const line = (date: string, time: string, title: string, raw: string, category: Category, amount: number): Transaction =>
  ({ id: `${date}-${time}-${title}-${amount}`, date, time, title, raw, category, amount, logo: logos[title] });

const currentTransactions: Transaction[] = [
  line('2026-12-15', '15:42', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 7.00 GEL 13.12.2026', 'transfer', -7),
  line('2026-12-09', '14:18', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 120.00 GEL 08.12.2026', 'transfer', -120),
  line('2026-12-09', '10:36', 'საკომისიო', 'საკომისიო', 'fee', -1),
  line('2026-12-09', '10:35', 'ნიკოლოზ ბერიძე', 'სწრაფი გადარიცხვა, ნიკოლოზ ბერიძე, ა/ნ: GE00TB0000000000000000', 'transfer', -2000),
  line('2026-12-09', '10:31', 'დეპოზიტიდან', 'დეპოზიტის თანხის ჩარიცხვა', 'income', 2000),
  line('2026-12-08', '13:27', 'საქართველოს ბანკი', 'გადახდა - JSC BOG P2P TRANSFER 250.00 GEL 05.12.2026', 'transfer', -250),
  line('2026-12-06', '12:09', 'ნიკორა', 'გადახდა - NIKORA SUPERMARKET 6.40 GEL 04.12.2026', 'food', -6.4),
  line('2026-12-02', '14:48', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 150.00 GEL 30.11.2026', 'transfer', -150),
  line('2026-12-02', '14:47', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 1200.00 GEL 30.11.2026', 'transfer', -1200),
  line('2026-12-02', '14:46', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 1100.00 GEL 30.11.2026', 'transfer', -1100),
  line('2026-12-02', '14:45', 'საქართველოს ბანკი', 'გადახდა - JSC BOG P2P TRANSFER 350.00 GEL 30.11.2026', 'transfer', -350),
  line('2026-12-02', '14:44', 'თიბისი ბანკი', 'გადახდა - TBC_P2P 1200.00 GEL 30.11.2026', 'transfer', -1200),
  line('2026-12-01', '09:05', 'ჩარიცხვა', 'ანგარიშზე მიღებული ჩარიცხვა', 'income', 4200),
  line('2026-11-26', '13:51', 'საქართველოს ბანკი', 'გადახდა - JSC BOG P2P TRANSFER 60.00 GEL 24.11.2026', 'transfer', -60),
  line('2026-11-18', '13:16', 'საქართველოს ბანკი', 'გადახდა - JSC BOG P2P TRANSFER 300.00 GEL 16.11.2026', 'transfer', -300),
];

const current: Customer = {
  name: 'ნიკოლოზ ბერიძე',
  accounts: [
    { id: 'card', kind: 'card', name: 'Debit Mastercard Digital', tail: '4417', balances: [{ currency: 'GEL', amount: 8.46 }, { currency: 'USD', amount: 0 }, { currency: 'EUR', amount: 0 }] },
  ],
  total: 8.46,
  points: 0,
  transactions: currentTransactions,
  upcoming: [],
  templates: [{ id: 'aleksandre', name: 'ალექსანდრე ბ.', kind: 'person', last: 120 }],
};

/* ── A customer with more going on ──────────────────────────────────────── */

const merchants: [title: string, raw: string, category: Category, low: number, high: number, weight: number][] = [
  ['ნიკორა', 'NIKORA SUPERMARKET', 'food', 4, 46, 10],
  ['Wolt', 'WOLT GEORGIA', 'food', 18, 62, 8],
  ['McDonald’s', 'MCDONALDS RUSTAVELI', 'food', 12, 38, 5],
  ['კარფური', 'CARREFOUR TBILISI', 'food', 18, 140, 3],
  ['ვისოლი', 'WISSOL PETROLEUM', 'transport', 50, 110, 3],
  ['PSP', 'PSP PHARMACY', 'health', 8, 74, 2],
  ['Xiaomi', 'XIAOMI STORE', 'shopping', 40, 190, 1],
];

/** The same made-up history on every load. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const iso = (date: Date) => date.toISOString().slice(0, 10);
export const addDays = (date: string, days: number) => iso(new Date(Date.parse(`${date}T00:00:00Z`) + days * 864e5));
const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** A livelier last week: what a quiet week's line has to show. It adds up to nothing, so no figure before it changes. */
const lately: [date: string, time: string, title: string, raw: string, category: Category, amount: number][] = [
  ['2026-12-11', '08:40', 'McDonald’s', 'გადახდა - MCDONALDS RUSTAVELI 14.00 GEL', 'food', -14],
  ['2026-12-11', '10:20', 'მამა', 'პირადი გადარიცხვა, მამა', 'transfer', 350],
  ['2026-12-11', '21:34', 'Wolt', 'გადახდა - WOLT GEORGIA 38.00 GEL', 'food', -38],
  ['2026-12-12', '09:28', 'ნიკორა', 'გადახდა - NIKORA SUPERMARKET 12.00 GEL', 'food', -12],
  ['2026-12-12', '19:10', 'Xiaomi', 'გადახდა - XIAOMI STORE 265.00 GEL', 'shopping', -265],
  ['2026-12-12', '21:41', 'Wolt', 'გადახდა - WOLT GEORGIA 34.00 GEL', 'food', -34],
  ['2026-12-13', '13:04', 'დიანა კ.', 'პირადი გადარიცხვა, დიანა კ.', 'transfer', 250],
  ['2026-12-13', '16:22', 'კარფური', 'გადახდა - CARREFOUR TBILISI 80.00 GEL', 'food', -80],
  ['2026-12-14', '10:12', 'ნიკორა', 'გადახდა - NIKORA SUPERMARKET 21.00 GEL', 'food', -21],
  ['2026-12-14', '13:05', 'McDonald’s', 'გადახდა - MCDONALDS RUSTAVELI 27.00 GEL', 'food', -27],
  ['2026-12-14', '15:31', 'ანასტასია მ.', 'პირადი გადარიცხვა, ანასტასია მ.', 'transfer', 180],
  ['2026-12-14', '20:43', 'Wolt', 'გადახდა - WOLT GEORGIA 46.00 GEL', 'food', -46],
  ['2026-12-15', '13:21', 'McDonald’s', 'გადახდა - MCDONALDS RUSTAVELI 23.00 GEL', 'food', -23],
  ['2026-12-15', '20:05', 'ალექსანდრე ბ.', 'პირადი გადარიცხვა, ალექსანდრე ბ.', 'transfer', -280],
  ['2026-12-16', '08:52', 'ნიკორა', 'გადახდა - NIKORA SUPERMARKET 17.00 GEL', 'food', -17],
  ['2026-12-16', '11:34', 'Xiaomi', 'თანხის დაბრუნება - XIAOMI STORE 265.00 GEL', 'shopping', 265],
  ['2026-12-16', '14:16', 'Wolt', 'გადახდა - WOLT GEORGIA 42.00 GEL', 'food', -42],
  ['2026-12-16', '17:46', 'ვისოლი', 'გადახდა - WISSOL PETROLEUM 86.00 GEL', 'transport', -86],
  ['2026-12-16', '20:12', 'ნიკორა', 'გადახდა - NIKORA SUPERMARKET 60.00 GEL', 'food', -60],
];

function history(): Transaction[] {
  const next = random(37);
  const rows: Transaction[] = lately.map(entry => line(...entry));
  const bag = merchants.flatMap(merchant => Array<typeof merchant>(merchant[5]).fill(merchant));
  for (let back = 0; back < 92; back++) {
    const date = addDays(today, -back);
    const day = Number(date.slice(8));
    const fixed: [number, string, string, Category, number][] = [];
    if (day === 1) fixed.push([9 * 60 + 5, 'ხელფასი', 'ხელფასის ჩარიცხვა, შპს მაგალითი', 'income', 2300]);
    if (day === 15) fixed.push([9 * 60 + 12, 'ხელფასი', 'ხელფასის ჩარიცხვა, შპს მაგალითი', 'income', 800]);
    if (day === 2) fixed.push([12 * 60 + 10, 'ბინის ქირა', 'პირადი გადარიცხვა, ბინის ქირა', 'home', -950]);
    if (day === 22) fixed.push([8 * 60, 'სესხის გადახდა', 'სესხის დაფარვა გრაფიკით', 'loan', -248]);
    if (day === 3) fixed.push([19 * 60 + 20, 'თელასი', 'კომუნალური გადახდა, თელასი', 'home', -(58 + Math.round(next() * 40))]);
    if (day === 5) fixed.push([20 * 60 + 2, 'მაგთი', 'კომუნალური გადახდა, მაგთი ინტერნეტი', 'home', -45]);
    if (day === 6) fixed.push([11 * 60 + 40, 'დანაზოგში', 'გადარიცხვა საკუთარ ანგარიშზე', 'saving', -300]);
    if (day === 12) fixed.push([7 * 60 + 1, 'Netflix', 'NETFLIX.COM', 'fun', -32.9]);
    if (day === 14) fixed.push([7 * 60 + 5, 'Spotify', 'SPOTIFY.COM', 'fun', -16.9]);
    if (day === 18 || day === 4) fixed.push([18 * 60 + 33, 'ალექსანდრე ბ.', 'პირადი გადარიცხვა, ალექსანდრე ბ.', 'transfer', -(40 + Math.round(next() * 16) * 10)]);
    if (day === 10 || day === 25) fixed.push([13 * 60 + 14, 'დიანა კ.', 'პირადი გადარიცხვა, დიანა კ.', 'transfer', 60 + Math.round(next() * 14) * 10]);
    for (const [minutes, title, raw, category, amount] of fixed) rows.push(line(date, clock(minutes), title, raw, category, amount));
    const visits = back === 0 ? 2 : Math.floor(next() * 4.1);
    for (let visit = 0; visit < visits; visit++) {
      const [title, raw, category, low, high] = bag[Math.floor(next() * bag.length)];
      const amount = Math.round((low + next() ** 1.6 * (high - low)) * 100) / 100;
      const minutes = back === 0 ? 8 * 60 + 20 + visit * 95 : 9 * 60 + Math.floor(next() * 720);
      rows.push(line(date, clock(minutes), title, `გადახდა - ${raw} ${amount.toFixed(2)} GEL`, category, -amount));
    }
  }
  return rows
    .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
    .map((row, index) => ({ ...row, id: `${index}` }));
}

const fuller: Customer = {
  name: 'ნიკოლოზ ბერიძე',
  accounts: [
    { id: 'card', kind: 'card', name: 'Debit Mastercard Digital', tail: '4417', balances: [{ currency: 'GEL', amount: 1284.5 }, { currency: 'USD', amount: 320 }, { currency: 'EUR', amount: 45.2 }] },
    { id: 'savings', kind: 'savings', name: 'დანაზოგი', tail: '8020', balances: [{ currency: 'GEL', amount: 2400 }] },
    { id: 'deposit', kind: 'deposit', name: 'ანაბარი', tail: '1156', balances: [{ currency: 'GEL', amount: 5000 }], rate: 11.5 },
    { id: 'loan', kind: 'loan', name: 'სამომხმარებლო სესხი', tail: '7302', balances: [{ currency: 'GEL', amount: 3860 }], borrowed: 6000, next: { amount: 248, date: '2026-12-22' } },
  ],
  total: 9637.24,
  points: 1240,
  transactions: history(),
  upcoming: [
    { id: 'loan', title: 'სესხის გადახდა', date: '2026-12-22', amount: -248, kind: 'loan' },
    { id: 'silknet', title: 'სილქნეტი', date: '2026-12-24', amount: -39, kind: 'bill' },
    { id: 'gas', title: 'თბილისი ენერჯი', date: '2026-12-27', amount: -112.4, kind: 'bill' },
    { id: 'salary', title: 'ხელფასი', date: '2027-01-01', amount: 2300, kind: 'income' },
    { id: 'telasi', title: 'თელასი', date: '2027-01-03', amount: -76, kind: 'bill' },
    { id: 'magti', title: 'მაგთი', date: '2027-01-05', amount: -45, kind: 'bill' },
    { id: 'netflix', title: 'Netflix', date: '2027-01-12', amount: -32.9, kind: 'subscription' },
  ].map(entry => ({ ...entry, logo: logos[entry.title] })) as Upcoming[],
  templates: [
    { id: 'aleksandre', name: 'ალექსანდრე ბ.', kind: 'person', photo: '/prototypes/photo-irakli.png', last: 120 },
    { id: 'diana', name: 'დიანა კ.', kind: 'person', photo: '/prototypes/photo-diana.png', last: 80 },
    { id: 'father', name: 'მამა', kind: 'person', photo: '/prototypes/photo-father.png', last: 200 },
    { id: 'anastasia', name: 'ანასტასია მ.', kind: 'person', photo: '/prototypes/photo-anastasia.png', last: 45 },
    { id: 'telasi', name: 'თელასი', kind: 'bill', photo: '/prototypes/logo-telasi.png', last: 76 },
    { id: 'phone', name: 'ჩემი ნომერი', kind: 'phone', last: 15 },
  ],
};

/* ── The same customer with several products of a kind ──────────────────── */

const [mainCard, savings, deposit, loan] = fuller.accounts;
const many: Customer = {
  ...fuller,
  accounts: [
    mainCard,
    { id: 'card-gold', kind: 'card', name: 'Mastercard Gold', tail: '9052', face: 'gold', balances: [{ currency: 'GEL', amount: 640.2 }, { currency: 'USD', amount: 0 }, { currency: 'EUR', amount: 0 }] },
    { id: 'card-standard', kind: 'card', name: 'Mastercard Standard', tail: '3316', face: 'letters', balances: [{ currency: 'GEL', amount: 85 }, { currency: 'USD', amount: 0 }, { currency: 'EUR', amount: 0 }] },
    savings,
    deposit,
    { id: 'deposit-usd', kind: 'deposit', name: 'ანაბარი დოლარში', tail: '2280', balances: [{ currency: 'USD', amount: 1500 }], rate: 3 },
    loan,
    { id: 'loan-car', kind: 'loan', name: 'ავტოსესხი', tail: '6114', balances: [{ currency: 'GEL', amount: 12400 }], borrowed: 16000, next: { amount: 410, date: '2027-01-05' } },
  ],
  total: 14241.59, // fuller's, the two cards, and 1 500 $ at the official rate
  upcoming: [...fuller.upcoming, { id: 'loan-car', title: 'ავტოსესხის გადახდა', date: '2027-01-05', amount: -410, kind: 'loan' } as Upcoming].sort((a, b) => a.date.localeCompare(b.date)),
};

export const customers = { many, fuller, current };
export type CustomerKey = keyof typeof customers;

/* ── Figures worked out from the rows, never typed in by hand ───────────── */

/** The card's lari balance after each transaction, oldest first, starting before the first one. `t` is minutes since the start. */
export function balanceLine(customer: Customer) {
  const now = customer.accounts[0].balances[0].amount;
  const oldestFirst = [...customer.transactions].reverse();
  let balance = now - oldestFirst.reduce((sum, row) => sum + row.amount, 0);
  const start = Date.parse(`${oldestFirst[0].date}T00:00:00Z`);
  const minute = (date: string, time: string) => (Date.parse(`${date}T${time}:00Z`) - start) / 6e4;
  const points = [{ t: 0, date: oldestFirst[0].date, time: '00:00', balance: round(balance), row: undefined as Transaction | undefined }];
  for (const row of oldestFirst) points.push({ t: minute(row.date, row.time), date: row.date, time: row.time, balance: round((balance += row.amount)), row });
  points.push({ t: minute(today, '12:00'), date: today, time: '12:00', balance: now, row: undefined });
  return points;
}

/** The card's lari balance at the end of each day, oldest first, up to and including today. */
export function dailyBalance(customer: Customer, days: number) {
  const points = balanceLine(customer);
  return Array.from({ length: days }, (_, index) => {
    const date = addDays(today, index - days + 1);
    return { date, balance: points.findLast(point => point.date <= date)?.balance ?? points[0].balance };
  });
}

const round = (value: number) => Math.round(value * 100) / 100;

/** Newest day first, with the day's rows in order. */
export function byDay(rows: Transaction[]) {
  const days: { date: string; rows: Transaction[] }[] = [];
  for (const row of rows) {
    const last = days.at(-1);
    if (last?.date === row.date) last.rows.push(row);
    else days.push({ date: row.date, rows: [row] });
  }
  return days;
}

/** Money spent by category in a month ('2026-12'), biggest first. Savings and own transfers are not spending. */
export function spendingByCategory(customer: Customer, month = today.slice(0, 7)) {
  const sums = new Map<Category, number>();
  for (const row of customer.transactions) {
    if (!row.date.startsWith(month) || row.amount >= 0 || row.category === 'saving') continue;
    sums.set(row.category, round((sums.get(row.category) ?? 0) - row.amount));
  }
  return [...sums].map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount);
}

/** Money in and money out in a month ('2026-12'). Both above zero. */
export function monthFlow(customer: Customer, month = today.slice(0, 7)) {
  const rows = customer.transactions.filter(row => row.date.startsWith(month));
  return { in: round(rows.reduce((sum, row) => sum + Math.max(row.amount, 0), 0)), out: round(rows.reduce((sum, row) => sum - Math.min(row.amount, 0), 0)) };
}
