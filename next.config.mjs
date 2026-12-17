import { readFileSync } from 'node:fs';
import { movedPages } from './content/moves.mjs';

const plan = JSON.parse(readFileSync(new URL('./content/component-plan.json', import.meta.url), 'utf8'));

/** @type {import('next').NextConfig} */
export default {
  trailingSlash: true,
  // While developing only: Next's own badge would cover the bottom of the sidebar.
  devIndicators: { position: 'bottom-right' },
  // Merged, renamed and retired component pages lead to where they went. Not permanent: the new names are proposed.
  redirects: async () => movedPages(plan).map(([source, destination]) => ({ source, destination, permanent: false })),
};
