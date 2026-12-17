/**
 * Keeps what can be an amount: digits, one dot, two decimals. A typed comma becomes the dot.
 * Pasted thousands are read as thousands: "1,250.00", "1.250,00" and "1 250,00" all give 1250.00.
 */
export function cleanAmount(text: string) {
  let amount = text.replace(/[^\d.,]/g, '');
  if (/^\d{1,3}(,\d{3})+(\.\d*)?$/.test(amount)) amount = amount.replaceAll(',', '');
  else if (/^\d{1,3}((\.\d{3})+,\d*|(\.\d{3}){2,})$/.test(amount)) amount = amount.replaceAll('.', '');
  const [whole, ...decimals] = amount.replaceAll(',', '.').split('.');
  return decimals.length ? `${whole}.${decimals.join('').slice(0, 2)}` : whole;
}
