'use client';

import { memo, useCallback, useState, type CSSProperties } from 'react';
import type { DialConfig } from 'dialkit';
import type { Transition } from 'motion/react';
import { defineVariant, type VariantProps } from '../../types';
import { News as NewsDeck, Rates as RatesTable } from '../../parts';
import type { MoveStart } from '../../parts/MoveMoney';
import { Activity, type ActivityTab } from './Activity';
import { Products as Accounts, type Containers } from './Products';
import { Rail as SideRail } from './Rail';
import { Standing as Chart, type Focus } from './Standing';
import { Top as TopBar } from './Top';
import type { LineShape } from './series';
import './desk.css';

const dials = {
  accounts: { type: 'select', options: [{ value: '3', label: '3, savings together' }, { value: '4', label: '4, each kind' }], default: '3' },
  profile: { type: 'select', options: [{ value: 'top', label: 'Top bar' }, { value: 'rail', label: 'Sidebar, bottom' }], default: 'rail' },
  pillHeight: [40, 32, 48, 1],
  logoSize: [28, 16, 40, 1],
  periodHeight: [32, 28, 48, 1],
  betweenSections: [40, 16, 80, 1],
  cardPadding: [16, 12, 24, 1],
  transferPadding: [16, 12, 28, 1],
  transferWidth: [296, 292, 400, 4],
  transferCard: { type: 'select', options: [{ value: 'categories', label: 'Categories only' }, { value: 'people', label: 'People and categories' }], default: 'categories' },
  glass: { strength: [0.5, 0, 1, 0.01], shadow: [1, 0, 3, 0.05] },
  layout: { underTopBar: [56, 0, 96, 2], mainWidth: [752, 640, 880, 8], sideWidth: [352, 320, 400, 8], gap: [64, 16, 96, 4] },
  chart: {
    height: [200, 140, 320, 4],
    dots: [0.4, 0, 1, 0.05],
    falling: { type: 'select', options: [{ value: 'red', label: 'Red, like the reference' }, { value: 'grey', label: 'Grey' }], default: 'red' },
    line: { type: 'select', options: [{ value: 'raw', label: 'Every transaction' }, { value: 'steps', label: 'True steps' }, { value: 'daily', label: 'End of day only' }], default: 'raw' },
    dimOutside: [0.3, 0.1, 0.8, 0.05],
  },
  news: { peek: [8, 0, 16, 1], side: { type: 'select', options: [{ value: 'left', label: 'Left, over the page' }, { value: 'right', label: 'Right, off the edge' }], default: 'left' }, swap: { type: 'spring', visualDuration: 0.36, bounce: 0.12 } },
  rail: { type: 'select', options: [{ value: 'icons', label: 'Icons, travelling tooltip' }, { value: 'labels', label: 'With labels' }], default: 'icons' },
  tooltipDelay: [350, 0, 800, 10],
} satisfies DialConfig;

/* The page holds the day picked on the chart and the open list. Only the list on the right draws again when they change. */
const [Rail, Top, Standing, Products, News, Rates] = [memo(SideRail), memo(TopBar), memo(Chart), memo(Accounts), memo(NewsDeck), memo(RatesTable)];

function Page({ customer, hidden, onHide, theme, onTheme, dials: dial }: VariantProps<typeof dials>) {
  const [focus, setFocus] = useState<Focus>(null);
  const [tab, setTab] = useState<ActivityTab>('done');
  const showUpcoming = useCallback(() => setTab('coming'), []);
  const rows = customer.upcoming.length ? 10 : 9;
  const size = {
    '--desk-main': `${dial.layout.mainWidth}px`, '--desk-side': `${dial.layout.sideWidth}px`, '--desk-gap': `${dial.layout.gap}px`, '--desk-under-top': `${dial.layout.underTopBar}px`, '--desk-logo': `${dial.logoSize}px`, '--desk-pill': `${dial.pillHeight}px`, '--desk-transfer': `${dial.transferWidth}px`, '--desk-transfer-sides': `${dial.transferPadding}px`, '--rd-tabs-height': `${dial.periodHeight}px`, '--desk-section': `${dial.betweenSections}px`, '--desk-pad': `${dial.cardPadding}px`,
    '--desk-glass': dial.glass.strength, '--desk-shadow': dial.glass.shadow,
  } as CSSProperties;

  return (
    <div className="desk" data-rail={dial.rail} data-falling={dial.chart.falling} style={size}>
      <Rail delay={dial.tooltipDelay} customer={customer} me={dial.profile === 'rail'} onUpcoming={showUpcoming} theme={theme} onTheme={onTheme} />
      <div className="desk-body">
        <Top key={`top-${customer.total}`} customer={customer} hidden={hidden} start={dial.transferCard as MoveStart} me={dial.profile === 'top'} />
        <main className="desk-main">
          <Standing
            key={customer.total}
            customer={customer}
            hidden={hidden}
            onHide={onHide}
            height={dial.chart.height}
            dots={dial.chart.dots}
            shape={dial.chart.line as LineShape}
            dim={dial.chart.dimOutside}
            onFocus={setFocus}
          />
          <Products key={`products-${customer.total}`} customer={customer} hidden={hidden} containers={Number(dial.accounts) as Containers} />
          <section className="rd-glass desk-box" aria-label="ვალუტის კურსები"><Rates /></section>
        </main>
        <aside className="desk-side">
          <News peek={dial.news.peek} side={dial.news.side as 'left' | 'right'} swap={dial.news.swap as Transition} />
          <Activity customer={customer} hidden={hidden} focus={focus} count={rows} tab={tab} onTab={setTab} />
        </aside>
      </div>
    </div>
  );
}

export const desk = defineVariant({ id: 'desk', name: 'Desk', idea: 'Where I stand', dials, show: ['accounts', 'profile', 'pillHeight', 'logoSize', 'periodHeight', 'betweenSections', 'cardPadding', 'transferPadding', 'transferWidth'], Page });
