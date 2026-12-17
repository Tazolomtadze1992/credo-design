import colorData from './colors.json';
import planData from './component-plan.json';
import componentData from './components.json';
import gradientData from './gradients.json';
import higData from './hig.json';
import { hrefOf, slugOf, whereOf } from './moves.mjs';
import radiusData from './radius.json';
import shadowData from './shadows.json';
import spacingData from './spacing.json';
import typographyData from './typography.json';

export type ComponentEntry = {
  /** The export's name. */
  name: string;
  /** The name people read. */
  title: string;
  group: string;
  summary: string;
  /** `original`: from the copied site. `user`: the user decided it. `proposed`: ours, confirmed by nobody. `note`: a remark, not a rule. */
  guidelines: { text: string; from: 'original' | 'user' | 'proposed' | 'note' }[];
  props: { name: string; values: string }[];
  figma: { id: string; source: string };
};
export type PlanStatus = 'ready' | 'change' | 'merge' | 'recipe' | 'retired';
export type Plan = {
  /** ready: stayed, nothing left to do. change: stayed, something is left. The other three are gone from the list. */
  status: PlanStatus;
  /** What was done, or why it went. */
  note?: string;
  /** What is still to do. A component is `ready` only without this. */
  left?: string;
  /** Stayed under a new name: the name it has today. */
  name?: string;
  /** merge: the component that took it in. */
  into?: string;
  /** recipe: the components it is made of, and its example in `demos/recipes`. */
  uses?: string[];
  recipe?: string;
};
export type ColorToken = { name: string; value: string; usage: string };
export type TypeStyle = { group: string; name: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing: string; usage?: string; family?: string };
export type Token = { name: string; value: string; usage: string };
export type Verdict = 'pass' | 'warn' | 'fail';
export type HigEntry = { slug: string; title: string; asks: string[]; checks: { verdict: Verdict; text: string }[] };

export const components = componentData as ComponentEntry[];
/** The record of the 57 original components, by their old names: what happened to each and what is left. */
export const componentPlan = planData as Record<string, Plan>;
export const colors = colorData as ColorToken[];
export const typography = typographyData as TypeStyle[];
export const spacing = spacingData as Token[];
export const radius = radiusData as Token[];
export const shadows = shadowData as Token[];
export const gradients = gradientData as { note: string; styles: Token[] };
export const hig = higData as Record<string, HigEntry>;

export const HIG_URL = 'https://developer.apple.com/design/human-interface-guidelines/';
const FIGMA_URL = 'https://www.figma.com/design/KSpgw3lkwI4IWydslkGfiG/MyCredo-Design-System';

/** Opens a component's node, or the library overview. */
export const figmaLink = (id?: string) => `${FIGMA_URL}?node-id=${id ? id.replace(':', '-') : '20-5648'}`;

export const groups = [...new Set(components.map(component => component.group))];
/** Components in sidebar order: group by group. */
export const orderedComponents = groups.flatMap(group => components.filter(component => component.group === group));

export { hrefOf, slugOf };
const titles = new Map(components.map(component => [component.name, component.title]));
/** A component's title. An old name, which has none, is split into words. */
export const titleOf = (name: string) => titles.get(name) ?? name.replace(/([a-z])([A-Z])/g, '$1 $2');

export const oldNames = Object.keys(componentPlan);
export const stays = (old: string) => ['ready', 'change'].includes(componentPlan[old].status);
/** The old name of a component of today. */
export const wasOf = (name: string) => oldNames.find(old => stays(old) && (componentPlan[old].name ?? old) === name)!;
export const planOf = (name: string) => componentPlan[wasOf(name)];
/** The old components that merged into this one. */
export const takesIn = (name: string) => oldNames.filter(old => componentPlan[old].into === name);
/** The page that answers for an old component today. */
export const whereIs = (old: string) => whereOf(old, componentPlan[old]);

/** In sidebar order: what a screen is made of, then the two guides for writing and checking it. The Overview stands alone. */
export const foundations = [
  { slug: 'colors', title: 'Colors', glyph: 'color' },
  { slug: 'gradients', title: 'Gradients', glyph: 'grad' },
  { slug: 'typography', title: 'Typography', glyph: 'type' },
  { slug: 'spacing', title: 'Spacing', glyph: 'space' },
  { slug: 'radius', title: 'Radius & elevation', glyph: 'radius' },
  { slug: 'icons', title: 'Icons', glyph: 'icons' },
  { slug: 'writing', title: 'Writing', glyph: 'write' },
  { slug: 'accessibility', title: 'Accessibility', glyph: 'a11y' },
] as const;

export const colorNamed = (name: string) => {
  const token = colors.find(color => color.name === name);
  if (!token) throw new Error(`No colour token called ${name}`);
  return token;
};
/** The card surface that contrast is measured on. */
export const surface = colorNamed('bg-additional').value;
