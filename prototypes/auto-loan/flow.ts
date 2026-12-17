import type { Flow } from '../types';
import { Amount } from './Amount';
import { AutoLoans } from './AutoLoans';
import { Code } from './Code';
import { Failure } from './Failure';
import { Home } from './Home';
import { Intro } from './Intro';
import { Loans } from './Loans';
import { Products } from './Products';
import { initial, type State } from './state';
import { Success } from './Success';
import { Terms } from './Terms';

const filled = { amount: '10000' };

export const autoLoan: Flow<State> = {
  slug: 'auto-loan',
  title: 'Auto loan',
  summary: 'From the home screen to a sent request.',
  initial,
  screens: [
    { id: 'home', title: 'Home', file: 'Home', figma: '75:10242', screen: Home, dark: true, hint: 'Tap the approved loan, or the Products tab.' },
    { id: 'products', title: 'Products', file: 'Products', figma: '75:10336', screen: Products },
    { id: 'loans', title: 'Loans', file: 'Loans', figma: '75:10223', screen: Loans, hint: 'The second card opens auto loans.' },
    { id: 'auto-loans', title: 'Kinds of auto loan', file: 'AutoLoans', figma: '75:10234', screen: AutoLoans },
    { id: 'intro', title: 'What it is', file: 'Intro', figma: '75:9896', screen: Intro },
    { id: 'amount', title: 'Amount and term', file: 'Amount', figma: '75:9877', screen: Amount, hint: 'Tap the amount to type. It must be from 500 to 20,000.' },
    { id: 'amount-typing', title: 'Typing the amount', file: 'Amount', figma: '75:9854', screen: Amount, state: { typing: true } },
    { id: 'terms', title: 'Terms and consents', file: 'Terms', figma: '75:10159', screen: Terms, state: filled, hint: 'The last consent is optional.' },
    { id: 'code', title: 'One-time code', file: 'Code', figma: '75:10186', screen: Code, over: 'terms', state: filled, hint: 'Any four digits work. 0000 ends in the error screen.' },
    { id: 'success', title: 'Sent', file: 'Success', figma: '75:10127', screen: Success, state: filled },
    { id: 'error', title: 'Not sent', file: 'Failure', figma: '75:10137', screen: Failure, state: filled },
  ],
};
