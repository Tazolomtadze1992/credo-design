import { today, type Currency } from './data';

const signs: Record<Currency, string> = { GEL: '₾', USD: '$', EUR: '€', RUB: '₽' };
const thin = '\u00a0';

/** 1 284,50 ₾. Georgian style: a space in thousands, a comma, the sign last. Money out gets a true minus. */
export function money(amount: number, currency: Currency = 'GEL', { plus = false, cents = true }: { plus?: boolean; cents?: boolean } = {}) {
  const { sign, whole, fraction } = moneyParts(amount);
  return `${sign || (plus && amount > 0 ? '+' : '')}${whole}${cents ? `,${fraction}` : ''}${thin}${signs[currency]}`;
}

/** The same amount in pieces, for a big figure with quieter cents. */
export function moneyParts(amount: number, currency: Currency = 'GEL') {
  const [whole, fraction] = Math.abs(amount).toFixed(2).split('.');
  return { sign: amount < 0 ? '−' : '', whole: whole.replace(/\B(?=(\d{3})+$)/g, thin), fraction, currency: signs[currency] };
}

/** 2,5861. Very small rates keep two more digits. */
export const rate = (value: number) => value.toFixed(value < 1 ? 6 : 4).replace('.', ',');
export const percent = (value: number) => `${String(Math.round(value * 10) / 10).replace('.', ',')}%`;

const months = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'];
const weekdays = ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი'];

export const monthName = (date: string) => months[Number(date.slice(5, 7)) - 1];
export const weekday = (date: string) => weekdays[new Date(`${date}T00:00:00Z`).getUTCDay()];
/** 15 დეკემბერი */
export const dayMonth = (date: string) => `${Number(date.slice(8))} ${monthName(date)}`;
/** 15 დეკ */
export const dayShort = (date: string) => `${Number(date.slice(8))} ${monthName(date).slice(0, 3)}`;
export const daysFromToday = (date: string) => Math.round((Date.parse(date) - Date.parse(today)) / 864e5);
/** დღეს, გუშინ, or the date. */
export const dayLabel = (date: string) => {
  const away = daysFromToday(date);
  return away === 0 ? 'დღეს' : away === -1 ? 'გუშინ' : away === 1 ? 'ხვალ' : dayMonth(date);
};

/** What an amount shows while balances are hidden. */
export const hiddenMoney = '••••';
