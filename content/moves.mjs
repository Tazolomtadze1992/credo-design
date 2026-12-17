// Where each of the original 57 component pages lives now. Plain JS, so the site, next.config.mjs, the tests and
// the parity script all read the same answer.

/** @param {string} name */
export const slugOf = name => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
/** @param {string} name */
export const hrefOf = name => `/components/${slugOf(name)}/`;

/**
 * The page that answers for an old component today.
 * @param {string} old
 * @param {{ status: string, name?: string, into?: string, recipe?: string }} plan
 */
export function whereOf(old, plan) {
  if (plan.status === 'merge') return hrefOf(plan.into ?? old);
  if (plan.status === 'recipe') return `/components/recipes/#${slugOf(plan.recipe ?? old)}`;
  if (plan.status === 'retired') return `/components/#${slugOf(old)}`;
  return hrefOf(plan.name ?? old);
}

/**
 * Old address and new address of every page that moved.
 * @param {Record<string, { status: string, name?: string, into?: string, recipe?: string }>} plans
 */
export const movedPages = plans =>
  Object.entries(plans).map(([old, plan]) => [hrefOf(old), whereOf(old, plan)]).filter(([from, to]) => from !== to);
