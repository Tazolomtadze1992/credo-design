'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { foundations, groups, hrefOf, orderedComponents, slugOf, titleOf } from '@/content';
import { screenPages } from '@/prototypes/list';
import { researchList } from '@/content/research/list';
import { Glyph, type GlyphName } from './Glyph';
import { Logo } from './Logo';

const groupGlyphs: Record<string, GlyphName> = {
  Actions: 'actions', Inputs: 'inputs', Selection: 'selection', Feedback: 'feedback', Navigation: 'navigation', 'Lists & data': 'lists', 'Banking blocks': 'banking',
};

const researchPages = [{ title: 'Overview', href: '/research/' }, ...researchList];

/** The heading a page is listed under. */
const sectionOf = (path: string) =>
  path.startsWith('components') ? 'Components'
  : path.startsWith('research') ? 'Research'
  : path === 'changelog' ? 'Resources'
  : screenPages.find(page => page.href === `/${path}/`)?.section ?? 'Foundations';

/** A heading that opens and closes what is under it. */
function Section({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: (title: string) => void; children: ReactNode }) {
  return (
    <>
      <div className="sec"><button type="button" aria-expanded={open} onClick={() => onToggle(title)}>{title}<Glyph name="open" size={16} /></button></div>
      {open && children}
    </>
  );
}

export function Sidebar({ current, open, onClose }: { current: string; open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [finding, setFinding] = useState(false);
  const findButton = useRef<HTMLButtonElement>(null);
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => new Set());
  // Foundations and Components start open. The others start closed, except the one the page is in.
  const [openSections, setOpenSections] = useState<Set<string>>(() => new Set(['Foundations', 'Components', ...(current ? [sectionOf(current)] : [])]));
  const router = useRouter();

  const stopFinding = () => {
    setQuery('');
    setFinding(false);
  };

  // Landing on a page ends the search and opens its section, and a component's group.
  useEffect(() => {
    stopFinding();
    if (current) setOpenSections(previous => new Set(previous).add(sectionOf(current)));
    const component = orderedComponents.find(item => `components/${slugOf(item.name)}` === current);
    if (component) setOpenGroups(previous => new Set(previous).add(component.group));
  }, [current]);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      if (event.key !== '/' || /INPUT|TEXTAREA/.test(document.activeElement?.tagName ?? '')) return;
      event.preventDefault();
      setFinding(true);
    };
    addEventListener('keydown', focusSearch);
    return () => removeEventListener('keydown', focusSearch);
  }, []);

  const matches = (text: string) => !query || text.toLowerCase().includes(query.toLowerCase());
  const overview = matches('overview');
  const pages = foundations.filter(page => matches(page.title));
  const sections = groups
    .map(group => ({ group, items: orderedComponents.filter(item => item.group === group && (matches(titleOf(item.name)) || matches(group))) }))
    .filter(section => section.items.length > 0);
  const research = researchPages.filter(page => matches(page.title) || matches('research'));
  const screens = screenPages.filter(page => matches(page.title) || matches(page.section));
  const plan = matches('all components') || matches('component plan');
  const recipes = matches('recipes');
  const changelog = matches('changelog');
  const firstResult = overview ? '/' : pages[0] ? `/${pages[0].slug}/` : sections[0] ? hrefOf(sections[0].items[0].name) : plan ? '/components/' : recipes ? '/components/recipes/' : screens[0] ? screens[0].href : research[0] ? research[0].href : changelog ? '/changelog/' : null;
  const currentPage = (path: string) => (current === path ? 'page' : undefined);

  const flip = (name: string) => (previous: Set<string>) => {
    const next = new Set(previous);
    if (!next.delete(name)) next.add(name);
    return next;
  };
  const toggle = (group: string) => setOpenGroups(flip(group));
  // A search shows its results wherever they are.
  const section = (title: string) => ({ title, open: Boolean(query) || openSections.has(title), onToggle: (name: string) => setOpenSections(flip(name)) });

  // Not part of the system itself, so these two sit at the bottom. A search brings them up with the other results.
  const more = (
    <>
      {research.length > 0 && (
        <Section {...section('Research')}>
          <div className="flat">
            {research.map(page => (
              <Link key={page.href} href={page.href} aria-current={currentPage(page.href.slice(1, -1))}>
                <Glyph name="book" />
                {page.title}
              </Link>
            ))}
          </div>
        </Section>
      )}
      {changelog && (
        <Section {...section('Resources')}>
          <div className="flat">
            <Link href="/changelog/" aria-current={currentPage('changelog')}>
              <Glyph name="log" />
              Changelog
            </Link>
          </div>
        </Section>
      )}
    </>
  );

  return (
    <aside className={open ? 'side open' : 'side'}>
      <div className="sbrand">
        {finding ? (
          <label className="sfind">
            <Glyph name="search" size={14} />
            <input
              autoFocus
              type="search"
              placeholder="Find a component"
              aria-label="Filter navigation"
              value={query}
              onChange={event => setQuery(event.target.value)}
              onBlur={() => { if (!query) setFinding(false); }}
              onKeyDown={event => {
                if (event.key === 'Enter' && firstResult) {
                  router.push(firstResult);
                  stopFinding();
                }
                if (event.key === 'Escape') {
                  stopFinding();
                  requestAnimationFrame(() => findButton.current?.focus());
                }
              }}
            />
            <kbd>esc</kbd>
          </label>
        ) : (
          <>
            <span className="mk"><Logo size={20} /></span>
            <b>MyCredo</b>
            <button ref={findButton} type="button" className="find" onClick={() => setFinding(true)} aria-label="Search" title="Search  /"><Glyph name="search" size={14} /></button>
            {/* Only holds the place for now: creating a prototype comes later. */}
            <button type="button" className="make" aria-disabled="true" aria-label="Create prototype, coming later" title="Create prototype: coming later"><Glyph name="create" size={15} /></button>
          </>
        )}
        <button type="button" className="shut" onClick={onClose} aria-label="Close navigation"><Glyph name="close" size={16} /></button>
      </div>
      <nav className="snav" aria-label="Sections">
        <div className="smain">
        {overview && <div className="flat"><Link href="/" aria-current={currentPage('')}><Glyph name="home" />Overview</Link></div>}
        {pages.length > 0 && (
          <Section {...section('Foundations')}>
            <div className="flat">
              {pages.map(page => (
                <Link key={page.slug} href={`/${page.slug}/`} aria-current={currentPage(page.slug)}>
                  <Glyph name={page.glyph} />
                  {page.title}
                </Link>
              ))}
            </div>
          </Section>
        )}
        {(sections.length > 0 || plan || recipes) && (
          <Section {...section('Components')}>
            {plan && <div className="flat"><Link href="/components/" aria-current={currentPage('components')}><Glyph name="plan" />All components</Link></div>}
            {sections.map(({ group, items }) => {
              const expanded = Boolean(query) || openGroups.has(group);
              return (
                <div key={group} className={expanded ? 'grp open' : 'grp'}>
                  <button type="button" aria-expanded={expanded} onClick={() => toggle(group)}>
                    <Glyph name={groupGlyphs[group]} size={14} />
                    {group}
                    <Glyph name="open" size={16} />
                    <span className="n">{items.length}</span>
                  </button>
                  <div className="items">
                    {items.map(item => (
                      <Link key={item.name} href={hrefOf(item.name)} aria-current={currentPage(`components/${slugOf(item.name)}`)}>{titleOf(item.name)}</Link>
                    ))}
                  </div>
                </div>
              );
            })}
            {recipes && <div className="flat"><Link href="/components/recipes/" aria-current={currentPage('components/recipes')}><Glyph name="book" />Recipes</Link></div>}
          </Section>
        )}
        {['Templates', 'Prototypes'].map(title => {
          const items = screens.filter(page => page.section === title);
          return items.length > 0 && (
            <Section key={title} {...section(title)}>
              <div className="flat">
                {items.map(page => <Link key={page.href} href={page.href} aria-current={currentPage(page.href.slice(1, -1))}><Glyph name={page.desktop ? 'desktop' : 'phone'} />{page.title}</Link>)}
              </div>
            </Section>
          );
        })}
        {query && more}
        {!overview && !pages.length && !sections.length && !plan && !recipes && !screens.length && !research.length && !changelog && <div className="nores">Nothing matches.</div>}
        </div>
        {!query && <div className="send">{more}</div>}
      </nav>
    </aside>
  );
}
