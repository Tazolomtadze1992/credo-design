export const initial = {
  currency: 'EUR',
  account: '',
  name: '',
  country: '',
  city: '',
  bankCode: '',
  bank: '',
  address: '',
  viaBank: false,
  midCountry: '',
  midCode: '',
  midBank: '',
  clientType: 'ფიზიკური პირი',
  files: [] as string[],
  amount: '',
  fee: 'სტანდარტული',
  purpose: 'Personal Transfer',
  promo: false,
  code: '',
};
export type State = typeof initial;

/** What Figma's filled screens show. */
export const recipient = {
  account: '13719713158835300',
  name: 'James Peters',
  country: 'ამერიკის შეერთებული შტატები (აშშ)',
  city: 'New York',
  bankCode: 'SIVGUS66XXX',
  bank: 'SILVERGATE BANK',
  address: '20 W 34th St., New York, NY 10001, United States',
  viaBank: true,
  midCountry: 'კანადა',
  midCode: 'YKSECAT1',
  midBank: 'YORKTON SECURITIES, INC',
} satisfies Partial<State>;

export const sent = { ...recipient, currency: 'USD', files: ['ამონაწერი.pdf'], amount: '100.00' } satisfies Partial<State>;

/** Each country's one sample bank. */
export const countries: Record<string, { flag: string; code: string; bank: string }> = {
  [recipient.country]: { flag: 'us', code: recipient.bankCode, bank: recipient.bank },
  [recipient.midCountry]: { flag: 'ca', code: recipient.midCode, bank: recipient.midBank },
};
export const flag = (country: string, size: 32 | 40) => (countries[country] ? `/prototypes/flag-${countries[country].flag}-${size}.svg` : undefined);

/** Figma says 15.00 on the form and in the total, 5.00 on the last screen. The prototype keeps 15. */
export const FEE = 15;
export const signOf = (currency: string) => (currency === 'USD' ? '$' : '€');
