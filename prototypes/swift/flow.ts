import type { Flow } from '../types';
import { Code } from './Code';
import { Details } from './Details';
import { Form } from './Form';
import { How } from './How';
import { Hub } from './Hub';
import { Operations } from './Operations';
import { Processing } from './Processing';
import { Review } from './Review';
import { initial, recipient, sent, type State } from './state';

export const swift: Flow<State> = {
  slug: 'swift',
  title: 'International transfer',
  summary: 'A SWIFT transfer, from choosing the operation to the bank processing it.',
  initial,
  screens: [
    { id: 'operations', title: 'Operations', file: 'Operations', figma: '75:12104', screen: Operations, hint: 'Tap the globe.' },
    { id: 'hub', title: 'International transfer', file: 'Hub', figma: '75:12181', screen: Hub },
    { id: 'how', title: 'How to send', file: 'How', figma: '75:12472', screen: How, over: 'hub', hint: 'The third option continues.' },
    { id: 'form', title: 'Recipient', file: 'Form', figma: '75:12203', screen: Form, hint: 'To skip the typing, open screen 6.' },
    { id: 'form-via', title: 'With a bank in between', file: 'Form', figma: '75:12225', screen: Form, state: { viaBank: true } },
    { id: 'form-filled', title: 'Recipient, filled in', file: 'Form', figma: '75:12253', screen: Form, state: recipient },
    { id: 'details', title: 'Amount and fee', file: 'Details', figma: '75:12307', screen: Details, state: { ...recipient, currency: 'USD' } },
    { id: 'details-filled', title: 'Amount and fee, filled in', file: 'Details', figma: '75:12330', screen: Details, state: sent },
    { id: 'review', title: 'Check before paying', file: 'Review', figma: '75:12360', screen: Review, state: sent },
    { id: 'code', title: 'One-time code', file: 'Code', figma: '75:12400', screen: Code, over: 'review', state: { ...sent, code: '4' }, hint: 'Any four digits work.' },
    { id: 'processing', title: 'Being processed', file: 'Processing', figma: '75:12457', screen: Processing, state: sent },
  ],
};
