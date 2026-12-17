'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { DialRoot, DialStore, useDialKit, type DialConfig, type ResolvedValues } from 'dialkit';
import 'dialkit/styles.css';
import { cx } from '@/system/lib/cx';
import { customers, type CustomerKey } from './data';
import { Spacing, useSpacing } from './Spacing';
import type { Variant } from './types';
import './base.css';
import './viewer.css';

/** What every design shares. Off the panel for now: the page keeps these starting values, and the theme and the hidden balances are set on the page. */
const shared = {
  theme: { type: 'select', options: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }], default: 'dark' },
  greys: { type: 'select', options: [{ value: 'neutral', label: 'Neutral' }, { value: 'tinted', label: 'Blue-tinted' }], default: 'neutral' },
  customer: { type: 'select', options: [{ value: 'many', label: 'Many products' }, { value: 'fuller', label: 'One of each' }, { value: 'current', label: 'Today’s 8,46 ₾' }], default: 'many' },
  hideBalances: false as boolean,
  textScale: [1, 0.9, 1.3, 0.01],
  density: [1, 0.75, 1.4, 0.01],
  radius: [16, 0, 32, 1],
  mainButton: { type: 'select', options: [{ value: 'flat', label: 'Flat coral' }, { value: 'gradient', label: 'App’s gradient' }], default: 'flat' },
  type: {
    total: { size: [36, 24, 56, 1], weight: [600, 400, 700, 100], lineHeight: [1.25, 1, 1.6, 0.05], spacing: [-0.025, -0.05, 0.02, 0.005] },
    titles: { size: [16, 14, 22, 1], weight: [600, 400, 700, 100] },
    body: { size: [14, 12, 18, 1], weight: [500, 400, 700, 100] },
    small: { size: [13, 12, 16, 1], weight: [400, 400, 700, 100] },
    lineHeights: { rows: [1.4, 1.1, 1.8, 0.05], text: [1.5, 1.1, 1.8, 0.05] },
  },
  colour: { _collapsed: true, accent: '#fc6250', link: '#1e6e91' },
} satisfies DialConfig;

/* A new name since dark is the start: a theme saved under the old one would hide it. */
const THEME = 'desk-theme-picked';

/** DialKit is for working on Desk: it shows on this computer, not on the published site. The starting values hold in both. */
const TUNING = process.env.NODE_ENV === 'development';

const panelOf = (variant: Variant) => `dashboard-${variant.id}`;

/** The panel: only the dials Desk shows. The others keep their starting values. A stable id keeps the moved ones. */
function VariantDials({ variant, onChange }: { variant: Variant; onChange: (values: unknown) => void }) {
  const values = useDialKit(variant.name, Object.fromEntries(variant.show.map(key => [key, variant.dials[key]])) as DialConfig, { id: panelOf(variant) });
  const text = JSON.stringify(values);
  useEffect(() => onChange({ ...defaults(variant.dials), ...JSON.parse(text) }), [variant, text, onChange]);
  return null;
}

/** A config's starting values, for the first render, before the panel has reported. */
function defaults(config: DialConfig): Record<string, unknown> {
  return Object.fromEntries(Object.entries(config).filter(([key]) => key !== '_collapsed').map(([key, value]) => {
    if (Array.isArray(value)) return [key, value[0]];
    if (value && typeof value === 'object') {
      if (!('type' in value) || typeof value.type !== 'string') return [key, defaults(value as DialConfig)];
      if (value.type === 'pad') { const { x, y } = value as { x?: number[]; y?: number[] }; return [key, { x: x?.[0] ?? 0, y: y?.[0] ?? 0 }]; }
      if (value.type === 'select') { const { default: start, options } = value as { default?: string; options: (string | { value: string })[] }; const first = options[0]; return [key, start ?? (typeof first === 'string' ? first : first.value)]; }
      if ('default' in value) return [key, value.default];
    }
    return [key, value];
  }));
}

/** Desk alone, full size, with DialKit beside it. */
export function Viewer({ variant }: { variant: Variant }) {
  /** DialKit open: it gets its own strip on the right, so it never covers the page. DialKit is asked, so the strip can't stay when the panel is closed. */
  const id = panelOf(variant);
  const open = useSyncExternalStore(useCallback(listen => DialStore.subscribe(id, listen), [id]), () => DialStore.getPanelOpen(id) ?? true, () => true);
  const panel = TUNING && open;
  const spacing = useSpacing();
  const [dials, setDials] = useState<unknown>(() => defaults(variant.dials));
  const [look, setLook] = useState(() => defaults(shared) as ResolvedValues<typeof shared>);

  const theme = look.theme as 'light' | 'dark';
  const setTheme = (next: 'light' | 'dark') => {
    setLook(now => ({ ...now, theme: next }));
    localStorage.setItem(THEME, next);
  };
  // The theme picked on the page is still there after a reload.
  useEffect(() => { if (localStorage.getItem(THEME) === 'light') setLook(now => ({ ...now, theme: 'light' })); }, []);
  // The whole page turns at once: without this every part fades at its own speed.
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = page.current;
    if (!element) return;
    element.dataset.turning = '';
    void element.offsetHeight;
    const frame = requestAnimationFrame(() => { delete element.dataset.turning; });
    return () => cancelAnimationFrame(frame);
  }, [theme]);

  const { total, titles, body, small, lineHeights } = look.type;
  const style = {
    '--rd-scale': look.textScale, '--rd-density': look.density, '--rd-radius': `${look.radius}px`, '--rd-accent': look.colour.accent,
    '--rd-cta': look.mainButton === 'gradient' ? 'var(--gradient-1)' : look.colour.accent,
    ...(look.theme === 'light' ? { '--rd-blue': look.colour.link } : null),
    '--rd-size-figure': `${total.size}px`, '--rd-weight-figure': total.weight, '--rd-line-figure': total.lineHeight, '--rd-track-figure': `${total.spacing}em`,
    '--rd-size-title': `${titles.size}px`, '--rd-weight-title': titles.weight,
    '--rd-size-body': `${body.size}px`, '--rd-weight-body': body.weight, '--rd-size-small': `${small.size}px`, '--rd-weight-small': small.weight,
    '--rd-line-row': lineHeights.rows, '--rd-line-text': lineHeights.text,
    '--rd-h': '100vh',
  } as CSSProperties;

  return (
    <div className={cx('vw', panel && 'has-panel')}>
      <div ref={page} className="rd" data-theme={theme} data-greys={look.greys} lang="ka" style={style}>
        <variant.Page customer={customers[look.customer as CustomerKey]} hidden={look.hideBalances} onHide={hideBalances => setLook(now => ({ ...now, hideBalances }))} theme={theme} onTheme={setTheme} dials={dials as never} />
      </div>
      {spacing ? <Spacing theme={theme} /> : null}
      <VariantDials variant={variant} onChange={setDials} />
      {TUNING ? <DialRoot position="top-right" theme="light" /> : null}
    </div>
  );
}
