import list from './list.json';

/** Research sources in sidebar order. Kept apart from the findings so the sidebar does not load all of them. */
export const researchList = list.map(item => ({ ...item, href: `/research/${item.slug}/` }));
