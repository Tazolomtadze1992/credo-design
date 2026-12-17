/** `focus` is the cell to move to. */
export type CodeChange = { code: string; focus: number };

/** Puts digits into a code from one cell onwards. A complete code always fills every cell. */
export function fillCode(code: string, index: number, text: string, length: number): CodeChange | null {
  const digits = text.replace(/\D/g, '').slice(0, length);
  if (!digits) return null;
  // Codes have no gaps: a digit typed further along goes to the first empty cell.
  const start = digits.length === length ? 0 : Math.min(index, code.length);
  const next = (code.slice(0, start) + digits + code.slice(start + digits.length)).slice(0, length);
  return { code: next, focus: Math.min(start + digits.length, length - 1) };
}

/** What a cell holds after typing, deleting or SMS autofill. A typed digit replaces the one already there. */
export function changeCell(code: string, index: number, text: string, length: number): CodeChange | null {
  const old = code[index] ?? '';
  const digits = text.replace(/\D/g, '');
  if (!digits) return old && !text ? { code: code.slice(0, index) + code.slice(index + 1), focus: index } : null;
  const typedOver = old !== '' && (digits.length === 2 || digits.length > length);
  return fillCode(code, index, typedOver ? digits.replace(old, '') : digits, length);
}
