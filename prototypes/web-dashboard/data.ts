import type { WebIconName } from './icons';

/* Everything personal here is made up: the name, the people, the amounts, the account number and the dates.
   The wording, the order and the number of rows follow the live page. */

export const customer = 'ნიკოლოზ ბერიძე';

export const menu: { icon: WebIconName; label: string }[] = [
  { icon: 'home', label: 'მთავარი' },
  { icon: 'operations', label: 'ოპერაციები' },
  { icon: 'loyalty', label: 'ლოიალობა' },
  { icon: 'products', label: 'პროდუქტები' },
  { icon: 'transactions', label: 'ტრანზაქციები' },
  { icon: 'offers', label: 'შეთავაზებები' },
  { icon: 'locations', label: 'ლოკაციები' },
  { icon: 'rates', label: 'ვალუტის კურსები' },
  { icon: 'contact', label: 'კონტაქტი' },
];

export const languages = [
  { code: 'ge', label: 'ქართული' },
  { code: 'gb', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'am', label: 'Ըայեռեն' },
  { code: 'az', label: 'Azərbaycanlı' },
];

export const total = '8,46 ₾';
export const balances = ['8,46 ₾', '0,00 $', '0,00 €'];

export const actions: { icon: WebIconName; label: string }[] = [
  { icon: 'out', label: 'გადარიცხვა' },
  { icon: 'phone', label: 'მობილურის შევსება' },
  { icon: 'utilities', label: 'კომუნალური გადახდები' },
];

export const news = ['შენი მეგობარი ბარათი', 'დაიწყე დაგროვება!', 'Cool-ების დაგროვება დაიწყო'];

export const rates = [
  { flag: 'us', label: '1 აშშ დოლარი', official: '2,5861 ₾', buy: '2,5830 ₾', sell: '2,5930 ₾' },
  { flag: 'eu', label: '1 ევრო', official: '2,7697 ₾', buy: '2,7630 ₾', sell: '2,7830 ₾' },
  { flag: 'ru', label: '1 რუბლი', official: '0,030923 ₾', buy: '0,029800 ₾', sell: '0,031800 ₾' },
];

export type Transaction = { title: string; time: string; kind: string; amount: string };

const card = 'საბარათე ოპერაცია';

export const days: { date: string; rows: Transaction[] }[] = [
  { date: '15 დეკემბერი, 2026', rows: [{ title: 'გადახდა - TBC_P2P 7.00 GEL 13.12.2026', time: '3:42 PM', kind: card, amount: '-7,00 ₾' }] },
  {
    date: '9 დეკემბერი, 2026',
    rows: [
      { title: 'გადახდა - TBC_P2P 120.00 GEL 08.12.2026', time: '2:18 PM', kind: card, amount: '-120,00 ₾' },
      { title: 'სწრაფი გადარიცხვა, ნიკოლოზ ბერიძე, ა/ნ: GE00TB0000000000000000', time: '10:35 AM', kind: 'სწრაფი გადარიცხვა', amount: '-2 000,00 ₾' },
      { title: 'საკომისიო', time: '10:35 AM', kind: 'მომსახურების საკომისიო', amount: '-1,00 ₾' },
      { title: 'დეპოზიტის თანხის ჩარიცხვა', time: '10:31 AM', kind: 'დეპოზიტის თანხის ჩარიცხვა', amount: '+2 000,00 ₾' },
    ],
  },
  { date: '8 დეკემბერი, 2026', rows: [{ title: 'გადახდა - JSC BOG P2P TRANSFER 250.00 GEL 05.12.2026', time: '1:27 PM', kind: card, amount: '-250,00 ₾' }] },
  { date: '6 დეკემბერი, 2026', rows: [{ title: 'გადახდა - NIKORA SUPERMARKET 6.40 GEL 04.12.2026', time: '12:09 PM', kind: card, amount: '-6,40 ₾' }] },
  {
    date: '2 დეკემბერი, 2026',
    rows: [
      { title: 'გადახდა - TBC_P2P 150.00 GEL 30.11.2026', time: '2:44 PM', kind: card, amount: '-150,00 ₾' },
      { title: 'გადახდა - TBC_P2P 1200.00 GEL 30.11.2026', time: '2:44 PM', kind: card, amount: '-1 200,00 ₾' },
      { title: 'გადახდა - TBC_P2P 1100.00 GEL 30.11.2026', time: '2:44 PM', kind: card, amount: '-1 100,00 ₾' },
      { title: 'გადახდა - JSC BOG P2P TRANSFER 350.00 GEL 30.11.2026', time: '2:44 PM', kind: card, amount: '-350,00 ₾' },
      { title: 'გადახდა - TBC_P2P 1200.00 GEL 30.11.2026', time: '2:44 PM', kind: card, amount: '-1 200,00 ₾' },
    ],
  },
  { date: '1 დეკემბერი, 2026', rows: [{ title: 'ჩარიცხვა', time: '9:05 AM', kind: 'ანგარიშზე მიღებული ჩარიცხვა', amount: '+4 200,00 ₾' }] },
  { date: '26 ნოემბერი, 2026', rows: [{ title: 'გადახდა - JSC BOG P2P TRANSFER 60.00 GEL 24.11.2026', time: '1:51 PM', kind: card, amount: '-60,00 ₾' }] },
  { date: '18 ნოემბერი, 2026', rows: [{ title: 'გადახდა - JSC BOG P2P TRANSFER 300.00 GEL 16.11.2026', time: '1:16 PM', kind: card, amount: '-300,00 ₾' }] },
];
