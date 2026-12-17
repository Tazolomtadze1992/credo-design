import appleHig from './apple-hig.json';
import atomicDesign from './atomic-design.json';
import bigProductTeams from './big-product-teams.json';
import fintech from './fintech.json';
import linear from './linear.json';
import { researchList } from './list';
import matureSystems from './mature-systems.json';
import synthesisData from './synthesis.json';
import vercel from './vercel.json';

// The research library, copied from credo-motion on 17 Dec 2026. Each source is one JSON file written from the real
// pages in our own words, every finding linked to the page it came from. `credo.fit` and `credo.note` compare a
// finding with credo-motion as it was on 27 Nov 2026, not with this system.
// scripts/research-md.mjs writes the same content to docs/research/ for agents.
export type FitName = 'match' | 'partly' | 'gap' | 'conflict' | 'n/a';
export type Finding = {
  id: string;
  topic: string;
  title: string;
  human: string;
  agent: string;
  key: boolean;
  credo: { fit: FitName; note: string };
  visual?: string | null;
  sources: string[];
};
export type Proposal = { title: string; why: string; change: string; touches?: string; effort: string; findings: string[] };
type SourceFile = {
  title: string;
  by: string;
  url: string;
  kind: string;
  summary: string;
  lens: string;
  topics: { id: string; title: string }[];
  findings: Finding[];
  proposals: Proposal[];
  reading: { title: string; url: string; why: string }[];
  gaps: { url: string; reason: string }[];
};
export type Source = SourceFile & { slug: string; href: string; fullTitle: string };
type Synthesis = {
  updated: string;
  intro: string;
  themes: { id: string; title: string; human: string; agent: string; findings: string[] }[];
  proposals: Proposal[];
};

const files: Record<string, unknown> = {
  'atomic-design': atomicDesign,
  'apple-hig': appleHig,
  vercel,
  linear,
  'big-product-teams': bigProductTeams,
  'mature-systems': matureSystems,
  fintech,
};
export const synthesis: Synthesis = synthesisData;
export const sources: Source[] = researchList.map(item => {
  const file = files[item.slug] as SourceFile;
  return { ...file, ...item, fullTitle: file.title };
});
export const sourceBySlug = (slug: string) => sources.find(source => source.slug === slug);

/** "apple-hig/hit-targets-44" → its source and finding. */
export function findingRef(ref: string) {
  const [slug, id] = ref.split('/');
  const source = sourceBySlug(slug);
  return { source, finding: source?.findings.find(item => item.id === id) };
}

export const FIT: Record<FitName, [short: string, long: string]> = {
  match: ['Match', 'credo-motion already did this'],
  partly: ['Partly', 'credo-motion did some of this'],
  gap: ['Gap', 'credo-motion didn’t do this yet'],
  conflict: ['Differs', 'credo-motion did it another way'],
  'n/a': ['Not for us', 'Not relevant to Credo'],
};
export const fitCounts = (findings: Finding[]) =>
  (Object.keys(FIT) as FitName[]).map(fit => [fit, findings.filter(item => item.credo.fit === fit).length] as const);
export const gapsIn = (source: Source) => source.findings.filter(item => item.credo.fit === 'gap').length;
