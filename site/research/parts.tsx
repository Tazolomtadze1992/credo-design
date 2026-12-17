import Link from 'next/link';
import { FIT, findingRef, fitCounts, type Finding, type FitName, type Proposal } from '@/content/research';
import { visualFor } from './visuals';

// Shared pieces of the research pages. Human parts sit in data-rv="human", agent parts in data-rv="agent";
// app/research/research.css shows one set.

/** Fit is a shape as well as a word, never colour alone. */
const marks = {
  match: <circle cx="7" cy="7" r="5.5" className="rs-fit__fill" />,
  partly: <><circle cx="7" cy="7" r="5" className="rs-fit__ring" /><path d="M7 2a5 5 0 0 1 0 10z" className="rs-fit__fill" /></>,
  gap: <circle cx="7" cy="7" r="5" className="rs-fit__ring" />,
  conflict: <><circle cx="7" cy="7" r="5" className="rs-fit__ring" /><path d="M3.6 10.4 10.4 3.6" className="rs-fit__ring" /></>,
  'n/a': <path d="M3.5 7h7" className="rs-fit__ring" />,
};
const FitMark = ({ fit }: { fit: FitName }) => (
  <svg className="rs-fit__mark" data-fit={fit} viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">{marks[fit]}</svg>
);
const Fit = ({ fit, long = false }: { fit: FitName; long?: boolean }) => (
  <span className="rs-fit" data-fit={fit} title={FIT[fit][1]}><FitMark fit={fit} />{FIT[fit][long ? 1 : 0]}</span>
);

/** How a set of findings sat against credo-motion: one bar, a segment per fit. */
export function FitBar({ findings, labels = true }: { findings: Finding[]; labels?: boolean }) {
  const counts = fitCounts(findings).filter(([, count]) => count);
  return (
    <div className="rs-fitbar">
      <div className="rs-fitbar__track" role="img" aria-label={counts.map(([fit, count]) => `${count} ${FIT[fit][0].toLowerCase()}`).join(', ')}>
        {counts.map(([fit, count]) => <span key={fit} data-fit={fit} style={{ flexGrow: count / findings.length }} />)}
      </div>
      {labels && <ul className="rs-fitbar__legend">{counts.map(([fit, count]) => <li key={fit}><FitMark fit={fit} />{count} {FIT[fit][0].toLowerCase()}</li>)}</ul>}
    </div>
  );
}

/** A link reads as its address without the scheme. */
const linkLabel = (url: string) => {
  const { hostname, pathname } = new URL(url);
  return hostname.replace(/^www\./, '') + pathname.replace(/\/$/, '');
};
export const SourceLinks = ({ urls }: { urls: string[] }) => (
  <span className="rs-links">{urls.map(url => <a key={url} href={url} target="_blank" rel="noreferrer">{linkLabel(url)}</a>)}</span>
);

/** Agent: links to the findings a proposal or big idea cites. */
export const RefList = ({ refs }: { refs: string[] }) => (
  <span className="rs-refs">
    {refs.map(ref => {
      const { source, finding } = findingRef(ref);
      return source && finding
        ? <Link key={ref} href={`${source.href}#agent-${finding.id}`}>{source.title}: {finding.title}</Link>
        : <code key={ref}>{ref}</code>;
    })}
  </span>
);

/** Human: a key finding as a card, its picture first when there is one. */
export function KeyCard({ slug, finding }: { slug: string; finding: Finding }) {
  const Visual = visualFor(`${slug}/${finding.id}`);
  return (
    <article className="rs-key" id={finding.id}>
      {Visual && <div className="rs-key__visual"><Visual /></div>}
      <div className="rs-key__copy">
        <h3>{finding.title}</h3>
        <p>{finding.human}</p>
        <p className="rs-key__credo"><Fit fit={finding.credo.fit} /> {finding.credo.note}</p>
        <details className="rs-more"><summary>More</summary><p>{finding.agent}</p><SourceLinks urls={finding.sources} /></details>
      </div>
    </article>
  );
}

/** Human: any other finding as one line that opens. */
export function FindingLine({ finding }: { finding: Finding }) {
  return (
    <li className="rs-line" id={finding.id}>
      <details>
        <summary><FitMark fit={finding.credo.fit} /><span><strong>{finding.title}</strong><span>{finding.human}</span></span></summary>
        <div className="rs-line__body">
          <p>{finding.agent}</p>
          <p className="rs-line__credo"><Fit fit={finding.credo.fit} long /> · {finding.credo.note}</p>
          <SourceLinks urls={finding.sources} />
        </div>
      </details>
    </li>
  );
}

/** Agent: the whole finding, plain, with its id. */
export function FindingFull({ slug, finding }: { slug: string; finding: Finding }) {
  return (
    <article className="rs-full" id={`agent-${finding.id}`}>
      <h4>{finding.title} <code>{slug}/{finding.id}</code>{finding.key && <span className="rs-tag">Key</span>}</h4>
      <p>{finding.agent}</p>
      <dl>
        <div><dt>Human line</dt><dd>{finding.human}</dd></div>
        <div><dt>credo-motion</dt><dd><Fit fit={finding.credo.fit} long /> · {finding.credo.note}</dd></div>
        {finding.visual && <div><dt>Picture idea</dt><dd>{finding.visual}</dd></div>}
        <div><dt>Sources</dt><dd><SourceLinks urls={finding.sources} /></dd></div>
      </dl>
    </article>
  );
}

const EFFORT: Record<string, string> = { small: 'Small', medium: 'Medium', large: 'Large' };

/** Human: a proposal. `refs` adds one link per source, to the first finding it gave this proposal. */
export function ProposalCard({ proposal, n, refs = [] }: { proposal: Proposal; n?: number; refs?: string[] }) {
  const from = new Map(refs.map(findingRef).flatMap(({ source, finding }) => (source && finding ? [[source.slug, { source, finding }] as const] : [])).reverse());
  return (
    <li className="rs-proposal">
      {n != null && <span className="rs-proposal__n">{n}</span>}
      <div className="rs-proposal__body">
        <h3>{proposal.title}</h3>
        <p>{proposal.why}</p>
        <details className="rs-more"><summary>What would change</summary><p>{proposal.change}</p></details>
        <p className="rs-proposal__meta">
          <span>{EFFORT[proposal.effort] ?? proposal.effort} change</span>
          {from.size > 0 && (
            <span>From {[...from.values()].reverse().map(({ source, finding }, index) => (
              <span key={source.slug}>{index > 0 && ', '}<Link href={`${source.href}#${finding.id}`}>{source.title}</Link></span>
            ))}</span>
          )}
        </p>
      </div>
    </li>
  );
}
