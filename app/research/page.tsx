import type { Metadata } from 'next';
import Link from 'next/link';
import { findingRef, gapsIn, sources, synthesis } from '@/content/research';
import { PageHead } from '@/site/PageHead';
import { FitBar, ProposalCard, RefList } from '@/site/research/parts';
import { visualFor } from '@/site/research/visuals';

export const metadata: Metadata = { title: 'Research' };

const total = sources.reduce((sum, source) => sum + source.findings.length, 0);

export default function ResearchPage() {
  return (
    <>
      <PageHead eyebrow="Research" title="Research library">{synthesis.intro}</PageHead>
      <p className="rs-by">{sources.length} sources · {total} findings · studied 27 Nov 2026 for credo-motion, copied here 17 Dec 2026</p>

      <div data-rv="human">
        <section className="rs-section">
          <h2>Ten proposals</h2>
          <p className="rs-section__note">The strongest ideas across every source, written for credo-motion. Nothing here is decided for this system.</p>
          <ol className="rs-proposals rs-proposals--grid">
            {synthesis.proposals.map((proposal, index) => <ProposalCard key={proposal.title} proposal={proposal} n={index + 1} refs={proposal.findings} />)}
          </ol>
        </section>
        <section className="rs-section">
          <h2>Big ideas</h2>
          <p className="rs-section__note">What several sources say in their own way.</p>
          <div className="rs-keys">
            {synthesis.themes.map(theme => {
              const Visual = visualFor(`theme/${theme.id}`);
              return (
                <article className="rs-key" key={theme.id} id={theme.id}>
                  {Visual && <div className="rs-key__visual"><Visual /></div>}
                  <div className="rs-key__copy">
                    <h3>{theme.title}</h3>
                    <p>{theme.human}</p>
                    <p className="rs-key__who">{[...new Set(theme.findings.map(ref => findingRef(ref).source?.title))].join(' · ')}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section className="rs-section">
          <h2>Sources</h2>
          <ul className="rs-sources">
            {sources.map(source => (
              <li key={source.slug}>
                <Link className="rs-source" href={source.href}>
                  {source.by !== source.title && <span className="rs-source__by">{source.by}</span>}
                  <strong>{source.title}</strong>
                  <span className="rs-source__lens">{source.lens}</span>
                  <FitBar findings={source.findings} labels={false} />
                  <small>{source.findings.length} findings · {gapsIn(source)} gaps</small>
                </Link>
              </li>
            ))}
          </ul>
          <div className="rs-legend">
            <span>Bars compare the findings with credo-motion on 27 Nov 2026. They haven’t been checked against this system.</span>
            <FitBar findings={sources.flatMap(source => source.findings)} />
          </div>
        </section>
      </div>

      <div data-rv="agent" className="rs-agent">
        <section className="rs-agent__head">
          <h2>How to use this library</h2>
          <ul>
            <li>Start at <code>docs/research/README.md</code>: these proposals and big ideas, with finding ids. Then read the source file that fits the task, <code>docs/research/&lt;slug&gt;.md</code>.</li>
            <li>Findings paraphrase the linked pages in our own words, read on {synthesis.updated}. Check the linked page before quoting a number to the user.</li>
            <li>The fit marks and notes compare with credo-motion on that date, not with this system. Paths and component names in them are credo-motion’s.</li>
            <li>Every proposal is <strong>proposed</strong>: raise it with the user, and never mark a rule decided from here.</li>
            <li>The source of truth is <code>content/research/*.json</code>. After editing it, run <code>npm run research</code>; a test fails if the Markdown is stale.</li>
          </ul>
        </section>
        <section className="rs-section">
          <h2>Proposals</h2>
          {synthesis.proposals.map((proposal, index) => (
            <article className="rs-full" key={proposal.title}>
              <h4>{index + 1}. {proposal.title} <span className="rs-tag">Proposed</span></h4>
              <dl>
                <div><dt>Why</dt><dd>{proposal.why}</dd></div>
                <div><dt>Change</dt><dd>{proposal.change}</dd></div>
                {proposal.touches && <div><dt>Touches</dt><dd>{proposal.touches}</dd></div>}
                <div><dt>Effort</dt><dd>{proposal.effort}</dd></div>
                <div><dt>Findings</dt><dd><RefList refs={proposal.findings} /></dd></div>
              </dl>
            </article>
          ))}
        </section>
        <section className="rs-section">
          <h2>Big ideas</h2>
          {synthesis.themes.map(theme => (
            <article className="rs-full" key={theme.id}>
              <h4>{theme.title} <code>{theme.id}</code></h4>
              <p>{theme.agent}</p>
              <dl><div><dt>Findings</dt><dd><RefList refs={theme.findings} /></dd></div></dl>
            </article>
          ))}
        </section>
        <section className="rs-section">
          <h2>Sources</h2>
          <div className="card tbl">
            <table>
              <thead><tr><th>Source</th><th>Slug</th><th>Findings</th><th>Key</th><th>Gaps</th><th>Pages not read</th></tr></thead>
              <tbody>
                {sources.map(source => (
                  <tr key={source.slug}>
                    <td><Link href={source.href}>{source.fullTitle}</Link></td>
                    <td><code>{source.slug}</code></td>
                    <td>{source.findings.length}</td>
                    <td>{source.findings.filter(item => item.key).length}</td>
                    <td>{gapsIn(source)}</td>
                    <td>{source.gaps.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
