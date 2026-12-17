/** The theme of this site. Credo's own parts are always light. */
export type Theme = 'light' | 'dark';

/** Where the choice is kept. app/layout.tsx reads the same key before the first paint. */
export const THEME_KEY = 'credo-ds-theme';
