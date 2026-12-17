'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { figmaLink, foundations, orderedComponents, slugOf, titleOf } from '@/content';
import { screenPages } from '@/prototypes/list';
import { researchList } from '@/content/research/list';
import { Glyph } from './Glyph';
import { ResearchView } from './research/ResearchView';
import { Sidebar } from './Sidebar';
import { THEME_KEY, type Theme } from './theme';

/** Anything with `data-copy` copies its value on click and reports it here. */
function useCopyToast() {
  const [message, setMessage] = useState('');
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (text: string) => {
      setMessage(text);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(''), 1300);
    };
    const copy = (event: MouseEvent) => {
      const source = (event.target as Element | null)?.closest<HTMLElement>('[data-copy]');
      if (!source) return;
      event.preventDefault();
      const text = source.dataset.copy ?? '';
      navigator.clipboard?.writeText(text).then(
        () => show(`Copied ${text.length > 40 ? 'code' : text}`),
        () => show('Copy blocked here'),
      );
    };
    document.addEventListener('click', copy);
    return () => {
      document.removeEventListener('click', copy);
      clearTimeout(timer);
    };
  }, []);
  return message;
}

export function Shell({ children }: { children: ReactNode }) {
  const current = (usePathname() || '/').replace(/^\/+|\/+$/g, '');
  const [theme, setTheme] = useState<Theme>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const toast = useCopyToast();

  // The inline script in app/layout.tsx has already set the saved theme.
  useEffect(() => setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'), []);
  useEffect(() => {
    setMenuOpen(false);
    if (!location.hash) window.scrollTo(0, 0);
  }, [current]);

  const switchTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    // Every colour changes at once: without this, anything with a transition lags behind the rest.
    const still = document.createElement('style');
    still.textContent = '*,*::before,*::after{transition:none !important}';
    document.head.append(still);
    document.documentElement.dataset.theme = next;
    void document.body.offsetHeight;
    requestAnimationFrame(() => requestAnimationFrame(() => still.remove()));
    try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode: keep it for this visit */ }
    setTheme(next);
  };

  const component = orderedComponents.find(item => `components/${slugOf(item.name)}` === current);
  const foundation = foundations.find(page => page.slug === current);
  const inResearch = current.split('/')[0] === 'research';
  const inPlan = current === 'components';
  const screenPage = screenPages.find(page => page.href === `/${current}/`);
  const inRecipes = current === 'components/recipes';
  const section = !current ? '' : component ? component.group : inPlan || inRecipes ? 'Components' : foundation ? 'Foundations' : inResearch ? 'Research' : screenPage?.section ?? 'Resources';
  const title = !current ? 'Overview'
    : component ? titleOf(component.name)
    : foundation ? foundation.title
    : inResearch ? researchList.find(page => page.href === `/${current}/`)?.title ?? 'Overview'
    : inPlan ? 'All components'
    : inRecipes ? 'Recipes'
    : screenPage?.title ?? 'Changelog';

  // A desktop prototype at full size has the window to itself.
  if (current.startsWith('prototypes/') && current.endsWith('/full')) return children;

  return (
    <>
      <Sidebar current={current} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main">
        <header className="bar">
          <button className="icob menu" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Glyph name="menu" size={16} /></button>
          <div className="path">
            {section && <><span>{section}</span>›</>}
            <b>{title}</b>
          </div>
          <span className="sp" />
          {inResearch
            ? <ResearchView />
            : <a className="btn hide-s" href={figmaLink(component?.figma.id)} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>}
          <button className="icob" onClick={switchTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            <Glyph name={theme === 'dark' ? 'moon' : 'sun'} size={16} />
          </button>
        </header>
        <div className="wrap">{children}</div>
      </main>
      <div className={toast ? 'toast on' : 'toast'} role="status">{toast}</div>
    </>
  );
}
