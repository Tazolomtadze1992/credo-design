export const initial = {
  noticeOpen: true,
  hidden: true,
  amount: '',
  months: 12,
  typing: false,
  consents: Array.from({ length: 7 }, () => true),
  code: '',
};
export type State = typeof initial;
