import type { IconName } from '../components/Icon';

/** The one vocabulary for status colours. */
export type Tone = 'success' | 'warning' | 'error' | 'info';
/** The colour families a card, a tile or an icon disc can be tinted with. */
export type Tint = 'secondary' | 'primary' | 'success' | 'warning' | 'info';

/** The icon a message falls back to. */
export const toneIcon = { success: 'check-filled', warning: 'error', error: 'error', info: 'info' } as const satisfies Record<Tone, IconName>;
/** The icon inside a result mark or a banner's disc. */
export const markIcon = { success: 'check', warning: 'error', error: 'close', info: 'info' } as const satisfies Record<Tone, IconName>;
