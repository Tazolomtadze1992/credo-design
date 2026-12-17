import type { ReactNode } from 'react';

/** Line glyphs for the documentation chrome, drawn to the edge of a 16px box with a 1.5 line. Product icons live in system/icons.ts. */
const glyphs = {
  home: <path d="M2.4 6.5L7.2 2.15a1.2 1.2 0 0 1 1.6 0L13.6 6.5a2 2 0 0 1 .65 1.47v4.93a1.35 1.35 0 0 1-1.35 1.35H3.1a1.35 1.35 0 0 1-1.35-1.35V7.97A2 2 0 0 1 2.4 6.5z" />,
  type: <path d="M2.75 4.25v-1.5h10.5v1.5M8 2.75v10.5M6 13.25h4" />,
  color: <><circle cx="8" cy="8" r="6.25" /><path d="M8 1.75v12.5" /></>,
  space: <path d="M1.75 3.5v9M14.25 3.5v9M4.75 8h6.5" />,
  radius: <path d="M2.25 13.75v-4.5a7 7 0 0 1 7-7h4.5" />,
  grad: <><rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3.25" /><path d="M2.7 13.3L13.3 2.7" /></>,
  icons: <><rect x="1.75" y="1.75" width="5" height="5" rx="1.25" /><rect x="9.25" y="1.75" width="5" height="5" rx="1.25" /><rect x="1.75" y="9.25" width="5" height="5" rx="1.25" /><circle cx="11.75" cy="11.75" r="2.5" /></>,
  a11y: <><circle cx="8" cy="3" r="1.5" /><path d="M2.75 6L8 7.1 13.25 6M8 7.1v2.5l-2.75 4.65M8 9.6l2.75 4.65" /></>,
  write: <path d="M10.7 2.4a1.3 1.3 0 0 1 1.84 0l1.06 1.06a1.3 1.3 0 0 1 0 1.84l-8 8-3.7.8.8-3.7z" />,
  book: <path d="M8 3.9C6.4 2.7 4.3 2.4 1.75 2.5v10.4c2.6-.1 4.7.2 6.25 1.35 1.55-1.15 3.65-1.45 6.25-1.35V2.5C11.7 2.4 9.6 2.7 8 3.9zM8 3.9v10.35" />,
  plan: <path d="M1.75 4.1l1.5 1.5 2.5-2.9M1.75 11.3l1.5 1.5 2.5-2.9M8.75 4.25h5.5M8.75 11.5h5.5" />,
  desktop: <><rect x="1.75" y="2.25" width="12.5" height="8.75" rx="2" /><path d="M5.25 14h5.5M8 11v3" /></>,
  phone: <><rect x="3.75" y="1.75" width="8.5" height="12.5" rx="2.25" /><path d="M7 11.75h2" /></>,
  log: <><path d="M8 4.5V8l2.4 1.5" /><circle cx="8" cy="8" r="6.25" /></>,
  // One for each group of components.
  actions: <><rect x="1.75" y="4.25" width="12.5" height="7.5" rx="3.75" /><path d="M5.5 8h5" /></>,
  inputs: <><rect x="1.75" y="3.5" width="12.5" height="9" rx="2.25" /><path d="M4.75 6.5v3" /></>,
  selection: <><rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3.25" /><path d="M5.2 8.2l2 2 3.6-4.2" /></>,
  feedback: <path d="M4 2.25h8a2.25 2.25 0 0 1 2.25 2.25v5A2.25 2.25 0 0 1 12 11.75H8.5L5 14.25v-2.5H4A2.25 2.25 0 0 1 1.75 9.5v-5A2.25 2.25 0 0 1 4 2.25z" />,
  navigation: <><circle cx="8" cy="8" r="6.25" /><path d="M10.6 5.4L9.1 9.1l-3.7 1.5 1.5-3.7z" /></>,
  lists: <path d="M5.75 3.5h8.5M5.75 8h8.5M5.75 12.5h8.5M2 3.5h.01M2 8h.01M2 12.5h.01" />,
  banking: <><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.25" /><path d="M1.75 6.25h12.5M4.5 10.25h2" /></>,
  open: <path fill="currentColor" stroke="none" d="M6 5.9v4.2c0 .4.43.64.77.44l3.6-2.1a.51.51 0 0 0 0-.88l-3.6-2.1A.51.51 0 0 0 6 5.9z" />,
  chev: <path d="M6 4l4 4-4 4" />,
  search: <><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></>,
  create: <><path d="M13.25 8.75v2.5a2.5 2.5 0 0 1-2.5 2.5h-6a2.5 2.5 0 0 1-2.5-2.5v-6a2.5 2.5 0 0 1 2.5-2.5h2.5" /><path d="M6.9 9.1l.4-1.9 5.6-5.6a1.06 1.06 0 0 1 1.5 1.5L8.8 8.7z" /></>,
  menu: <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />,
  close: <path d="M4 4l8 8M12 4l-8 8" />,
  sun: <><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></>,
  moon: <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z" />,
} satisfies Record<string, ReactNode>;

export type GlyphName = keyof typeof glyphs;

export function Glyph({ name, size = 15 }: { name: GlyphName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[name]}
    </svg>
  );
}
