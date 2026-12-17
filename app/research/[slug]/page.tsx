import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { sourceBySlug, sources } from '@/content/research';
import { PageHead } from '@/site/PageHead';
import { FindingFull, FindingLine, FitBar, KeyCard, ProposalCard, SourceLinks } from '@/site/research/parts';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sources.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const source = sourceBySlug((await params).slug);
  return { title: source?.title, description: source?.lens };
}

const KIND: Record<string, string> = { book: 'Book', guidelines: 'Guidelines', articles: 'Articles', 'design system': 'Design system' };

// One template for every source. Human: the lens, the key ideas as pictures, the rest one line each by topic.
// Agent: every finding in full with its id and sources, then proposals, reading and the pages that did not load.
export default async function ResearchSourcePage({ params }: Props) {
  const source = sourceBySlug((await params).slug);
  if (!source) notFound();
  const topics = source.topics
    .map(topic => ({ ...topic, findings: source.findings.filter(item => item.topic === topic.id) }))
    .filter(topic => topic.findings.length);
  const others = topics
    .map(topic => ({ ...topic, findings: topic.findings.filter(item => !item.key) }))
    .filter(topic => topic.findings.length);
  const reading = (
    <ul className="rs-reading">
      {source.reading.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a><span>{item.why}</span></li>)}
    </ul>
  );

  return (
    <>
      <PageHead eyebrow="Research" title={source.fullTitle}>{source.summary}</PageHead>
      <p className="rs-by">{source.by} · {KIND[source.kind] ?? source.kind} · <a href={source.url} target="_blank" rel="noreferrer">Original</a></p>

      <div data-rv="human">
        <p className="rs-lens">{source.lens}</p>
        <div className="rs-sourcefit">
          <FitBar findings={source.findings} />
          <p>How {source.findings.length} findings compared with credo-motion on 27 Nov 2026. Not yet checked against this system.</p>
        </div>
        <section className="rs-section">
          <h2>Key ideas</h2>
          <div className="rs-keys">{source.findings.filter(item => item.key).map(finding => <KeyCard key={finding.id} slug={source.slug} finding={finding} />)}</div>
        </section>
        <section className="rs-section">
          <h2>Everything else</h2>
          <p className="rs-section__note">One line each. Open one for the detail and the source.</p>
          {others.map(topic => (
            <div className="rs-topic" key={topic.id}>
              <h3>{topic.title}</h3>
              <ul className="rs-lines">{topic.findings.map(finding => <FindingLine key={finding.id} finding={finding} />)}</ul>
            </div>
          ))}
        </section>
        <section className="rs-section">
          <h2>Proposals</h2>
          <p className="rs-section__note">Written for credo-motion. Nothing here is decided for this system.</p>
          <ol className="rs-proposals">{source.proposals.map(proposal => <ProposalCard key={proposal.title} proposal={proposal} />)}</ol>
        </section>
        <section className="rs-section">
          <h2>Worth reading in full</h2>
          {reading}
        </section>
      </div>

      <div data-rv="agent" className="rs-agent">
        <section className="rs-agent__head">
          <p>Markdown for agents: <code>docs/research/{source.slug}.md</code> · data: <code>content/research/{source.slug}.json</code></p>
          <p><strong>Lens.</strong> {source.lens}</p>
          <FitBar findings={source.findings} />
        </section>
        {topics.map(topic => (
          <section className="rs-section" key={topic.id}>
            <h2>{topic.title} <code>{topic.id}</code></h2>
            {topic.findings.map(finding => <FindingFull key={finding.id} slug={source.slug} finding={finding} />)}
          </section>
        ))}
        <section className="rs-section">
          <h2>Proposals</h2>
          {source.proposals.map(proposal => (
            <article className="rs-full" key={proposal.title}>
              <h4>{proposal.title} <span className="rs-tag">Proposed</span></h4>
              <dl>
                <div><dt>Why</dt><dd>{proposal.why}</dd></div>
                <div><dt>Change</dt><dd>{proposal.change}</dd></div>
                <div><dt>Effort</dt><dd>{proposal.effort}</dd></div>
                <div><dt>Findings</dt><dd>{proposal.findings.map(id => <span key={id}><code>{source.slug}/{id}</code> </span>)}</dd></div>
              </dl>
            </article>
          ))}
        </section>
        <section className="rs-section">
          <h2>Reading</h2>
          {reading}
        </section>
        {source.gaps.length > 0 && (
          <section className="rs-section">
            <h2>Gaps</h2>
            <p className="rs-section__note">Pages that did not load. Nothing from them is in the findings.</p>
            <ul className="rs-reading">{source.gaps.map(gap => <li key={gap.url}><SourceLinks urls={[gap.url]} /><span>{gap.reason}</span></li>)}</ul>
          </section>
        )}
      </div>
    </>
  );
}
