import type { ComponentType, ReactNode } from 'react';

/* Pictures for the Human view, keyed "slug/finding-id" or "theme/id". Each teaches one idea at a glance in the
   site's colours (--rs-* through the .v-* classes in app/research/research.css), drawn here rather than copied from a source.
   A finding without one shows text only. Figures and labels follow the findings' own numbers. */

type VProps = { label: string; children: ReactNode; w?: number; h?: number };
type Point = { x: number; y: number };

const V = ({ label, children, w = 360, h = 200 }: VProps) => <figure className="rs-v" aria-label={label} role="img"><svg viewBox={`0 0 ${w} ${h}`}>{children}</svg></figure>;
const Check = ({ x, y }: Point) => <path className="v-good-line" d={`M${x - 5} ${y}l3.5 3.5L${x + 6} ${y - 5}`} />;
const Cross = ({ x, y }: Point) => <path className="v-line-ink" d={`M${x - 4.5} ${y - 4.5}l9 9m0-9-9 9`} />;
const Arrow = ({ x1, y, x2 }: { x1: number; y: number; x2: number }) => <><path className="v-line" d={`M${x1} ${y}H${x2 - 2}`} /><path className="v-line" d={`M${x2 - 6} ${y - 4}l4 4-4 4`} /></>;

// Atomic design: five stages, each built from the one before.
function AtomicStages() {
  const stages = [['Atoms', 'label, icon, input'], ['Molecules', 'search field'], ['Organisms', 'header'], ['Templates', 'layout'], ['Pages', 'real content']];
  return <V label="Atoms, molecules, organisms, templates and pages, each built from the one before" h={190}>
    {/* atoms */}
    <circle className="v-ink-2" cx="28" cy="72" r="5" /><rect className="v-fill" x="18" y="86" width="22" height="7" rx="3.5" /><rect className="v-card" x="16" y="100" width="26" height="12" rx="4" />
    {/* molecule */}
    <rect className="v-card" x="84" y="82" width="52" height="20" rx="10" /><circle className="v-ink-2" cx="96" cy="92" r="4" /><rect className="v-fill" x="104" y="89" width="24" height="6" rx="3" />
    {/* organism */}
    <rect className="v-card" x="160" y="66" width="62" height="52" rx="8" /><rect className="v-fill" x="168" y="74" width="20" height="6" rx="3" /><rect className="v-card" x="168" y="86" width="46" height="14" rx="7" /><rect className="v-soft" x="168" y="106" width="30" height="5" rx="2.5" />
    {/* template */}
    <rect className="v-card" x="244" y="44" width="46" height="90" rx="8" /><rect className="v-dashed" x="250" y="52" width="34" height="18" rx="4" /><rect className="v-dashed" x="250" y="76" width="34" height="28" rx="4" /><rect className="v-dashed" x="250" y="110" width="34" height="16" rx="4" />
    {/* page */}
    <rect className="v-card" x="306" y="44" width="46" height="90" rx="8" /><rect className="v-accent" x="312" y="52" width="34" height="18" rx="4" /><rect className="v-fill" x="312" y="76" width="34" height="6" rx="3" /><rect className="v-soft" x="312" y="86" width="24" height="5" rx="2.5" /><rect className="v-soft" x="312" y="95" width="30" height="5" rx="2.5" /><rect className="v-card" x="312" y="110" width="34" height="16" rx="8" />
    {stages.map(([name, note], i) => { const x = [29, 110, 191, 267, 329][i]; return <g key={name}>
      <text className="v-label" x={x} y="150" textAnchor="middle">{name}</text>
      <text className="v-small v-ink-3" x={x} y="164" textAnchor="middle">{note}</text>
    </g>; })}
    <Arrow x1={48} y={92} x2={78} /><Arrow x1={140} y={92} x2={156} /><Arrow x1={224} y={92} x2={240} /><Arrow x1={292} y={92} x2={304} />
  </V>;
}

// A control can look small; its tappable area stays 44 by 44 points.
function HitTarget() {
  return <V label="A 17 point icon inside a 44 by 44 point tappable area" h={180}>
    <rect className="v-dashed" x="128" y="38" width="104" height="104" rx="10" />
    <rect className="v-soft" x="150" y="60" width="60" height="60" rx="30" />
    <path className="v-line-ink" d="M172 80l16 10-16 10z" />
    <path className="v-line" d="M128 156h104M128 151v10M232 151v10" />
    <text className="v-label" x="180" y="174" textAnchor="middle">44 pt tappable</text>
    <path className="v-line" d="M246 38v104M241 38h10M241 142h10" />
    <text className="v-label" x="256" y="94">44 pt</text>
    <text className="v-small v-ink-3" x="60" y="94" textAnchor="middle">what you see</text>
    <path className="v-line" d="M92 90h52" />
  </V>;
}

// Tokens in tiers: a value, the job it does, the part that uses it.
function TokenTiers() {
  const rows = [['Primitive', 'blue-600', 'a value'], ['Semantic', 'accent/text', 'a job'], ['Component', 'button label', 'a use']];
  return <V label="Primitive tokens name values, semantic tokens name jobs, component tokens name uses" h={190}>
    {rows.map(([tier, name, what], i) => { const y = 24 + i * 54; return <g key={tier}>
      <text className="v-label v-ink-3" x="16" y={y + 22}>{tier}</text>
      <rect className="v-card" x="108" y={y} width="150" height="36" rx="8" />
      {i === 0 && <rect className="v-accent" x="118" y={y + 10} width="16" height="16" rx="4" />}
      {i === 1 && <text className="v-strong" x="120" y={y + 23} style={{ fill: 'var(--rs-chart)' }}>Aa</text>}
      {i === 2 && <rect className="v-accent" x="118" y={y + 9} width="34" height="18" rx="9" />}
      <text className="v-label" x={i === 2 ? 160 : 142} y={y + 22}>{name}</text>
      <text className="v-small v-ink-3" x="272" y={y + 22}>{what}</text>
      {i < 2 && <path className="v-line" d={`M183 ${y + 38}v12M179 ${y + 46}l4 4 4-4`} />}
    </g>; })}
  </V>;
}

// Status labels let a component be new, trusted or on its way out without deleting anything (Polaris's five).
function Lifecycle() {
  const steps = [['Alpha', 'v-soft'], ['Beta', 'v-soft'], ['Stable', 'v-good'], ['Legacy', 'v-fill'], ['Deprecated', 'v-fill']];
  return <V label="A lifecycle: alpha, beta, stable, legacy, deprecated; each move needs a checklist" h={130}>
    <path className="v-line" d="M36 52H324" />
    {steps.map(([name, cls], i) => { const x = 36 + i * 72; return <g key={name}>
      <circle className={cls} cx={x} cy="52" r="9" />{i === 2 && <Check x={x} y={52} />}
      <text className="v-label" x={x} y="84" textAnchor="middle">{name}</text>
    </g>; })}
    <text className="v-small v-ink-3" x="180" y="112" textAnchor="middle">each step has written entry criteria · old ones point to the new</text>
  </V>;
}

// Rules an agent can read and a test can check, beside examples.
function AgentLoop() {
  return <V label="Rules in Markdown feed the agent, the agent writes code, tests check the code against the rules" h={170}>
    <rect className="v-card" x="16" y="40" width="96" height="88" rx="8" />
    <text className="v-label" x="28" y="60">AGENTS.md</text>
    {[0, 1, 2, 3].map(i => <rect key={i} className="v-soft" x="28" y={72 + i * 12} width={[70, 56, 64, 44][i]} height="5" rx="2.5" />)}
    <rect className="v-card" x="140" y="56" width="80" height="56" rx="28" />
    <text className="v-label" x="180" y="88" textAnchor="middle">Agent</text>
    <rect className="v-card" x="248" y="40" width="96" height="88" rx="8" />
    <text className="v-label" x="260" y="60">Code</text>
    {[0, 1, 2].map(i => <rect key={i} className="v-fill" x="260" y={72 + i * 14} width={[60, 72, 48][i]} height="6" rx="3" />)}
    <Arrow x1={114} y={84} x2={138} /><Arrow x1={222} y={84} x2={246} />
    <path className="v-accent-line" d="M296 132v14H64v-14" /><path className="v-accent-line" d="M60 138l4-6 4 6" />
    <text className="v-label" x="180" y="162" textAnchor="middle" style={{ fill: 'var(--rs-chart)' }}>tests check the rules</text>
  </V>;
}

// Show the whole cost before the person commits: amount, fee, rate, what arrives.
function FeeBreakdown() {
  const rows = [['You send', '1,000.00 ₾'], ['Fee', '− 4.50 ₾'], ['We convert', '995.50 ₾'], ['Rate', '1 ₾ = 0.3710 $']];
  return <V label="A transfer breakdown: amount, fee, converted amount, rate, and what arrives" h={200}>
    <rect className="v-card" x="70" y="12" width="220" height="176" rx="14" />
    {rows.map(([k, v], i) => <g key={k}>
      <text className="v-small v-ink-2" x="88" y={42 + i * 26}>{k}</text>
      <text className="v-label" x="272" y={42 + i * 26} textAnchor="end" style={{ fontVariantNumeric: 'tabular-nums' }}>{v}</text>
    </g>)}
    <path className="v-line" d="M88 140h184" />
    <text className="v-label" x="88" y="166">They get</text>
    <text className="v-strong" x="272" y="166" textAnchor="end" style={{ fontVariantNumeric: 'tabular-nums' }}>369.33 $</text>
  </V>;
}

// One question per screen instead of one long form.
function OneThingPerPage() {
  return <V label="One long form compared with three screens of one question each" h={190}>
    <rect className="v-card" x="20" y="16" width="84" height="158" rx="10" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect className="v-soft" x="30" y={28 + i * 22} width="40" height="4" rx="2" /><rect className="v-card" x="30" y={35 + i * 22} width="64" height="9" rx="3" /></g>)}
    <Cross x={62} y={184} />
    {[0, 1, 2].map(i => { const x = 150 + i * 70; return <g key={i}>
      <rect className="v-card" x={x} y="36" width="58" height="118" rx="10" />
      <rect className="v-fill" x={x + 8} y="52" width="38" height="6" rx="3" />
      <rect className="v-card" x={x + 8} y="66" width="42" height="14" rx="4" />
      <rect className="v-accent" x={x + 8} y="132" width="42" height="12" rx="6" />
      {i < 2 && <Arrow x1={x + 60} y={95} x2={x + 68} />}
    </g>; })}
    <Check x={249} y={174} />
  </V>;
}

// Text that grows with the person's text size setting: iOS Body at five of its steps (apple-hig/dynamic-type-range).
function DynamicType() {
  const sizes: [number, string][] = [[14, 'xS'], [17, 'Large'], [23, 'xxxL'], [28, 'AX1'], [53, 'AX5']];
  let x = 24;
  return <V label="iOS body text at 14, 17, 23, 28 and 53 points, from extra small to the largest accessibility size" h={150}>
    <text className="v-small v-ink-3" x="24" y="26">iOS Body text, the same words at five settings</text>
    {sizes.map(([size, name]) => { const at = x; x += size * 1.18 + 18; return <g key={name}>
      <text x={at} y="98" style={{ fontSize: size * .9, fontWeight: 500 }}>Aa</text>
      <text className="v-small v-ink-3" x={at} y="124">{name}</text>
      <text className="v-small v-ink-2" x={at} y="138">{size} pt</text>
    </g>; })}
  </V>;
}

// Contrast: body text needs 4.5:1 against what is behind it; large text 3:1.
function Contrast() {
  return <V label="Text at 4.5 to 1 contrast passes; pale grey text at 2 to 1 fails" h={150}>
    <rect className="v-card" x="20" y="24" width="150" height="90" rx="12" />
    <text className="v-label v-ink-2" x="36" y="62">Due 27 Nov</text>
    <text className="v-small v-ink-3" x="36" y="96">4.6 : 1</text><Check x={152} y={92} />
    <rect className="v-card" x="190" y="24" width="150" height="90" rx="12" />
    <text className="v-label" x="206" y="62" style={{ fill: 'var(--rs-border-strong)' }}>Due 27 Nov</text>
    <text className="v-small v-ink-3" x="206" y="96">1.8 : 1</text><Cross x={322} y={92} />
    <text className="v-small v-ink-3" x="180" y="140" textAnchor="middle">Body text 4.5 : 1 · large text and icons 3 : 1</text>
  </V>;
}

// An interface inventory: screenshot every version of one thing; the mess makes the case.
function Inventory() {
  const buttons = [[18, 30, 70, 22, 11], [104, 28, 58, 26, 4], [178, 32, 84, 18, 9], [276, 26, 66, 28, 14], [26, 82, 90, 24, 6], [132, 80, 64, 28, 0], [214, 84, 74, 20, 10], [302, 80, 44, 26, 13], [40, 132, 60, 20, 10], [118, 128, 96, 26, 8], [236, 130, 70, 22, 3]];
  return <V label="Eleven different buttons collected from one product" h={180}>
    {buttons.map(([x, y, w, h, r], i) => <rect key={i} className={i % 3 === 0 ? 'v-accent' : i % 3 === 1 ? 'v-card' : 'v-fill'} x={x} y={y} width={w} height={h} rx={r} />)}
    <text className="v-small v-ink-3" x="180" y="174" textAnchor="middle">11 buttons, one job</text>
  </V>;
}

// A theme from three inputs: base, accent and contrast (drawn half light, half dark) generate every surface and text step.
function ThemeFromThree() {
  const ramp = ['var(--rs-bg)', 'var(--rs-bg-subtle)', 'var(--rs-fill)', 'var(--rs-fill-hover)', 'var(--rs-fill-active)', 'var(--rs-border-strong)', 'var(--rs-text-3)', 'var(--rs-text-2)', 'var(--rs-text)'];
  return <V label="Three inputs, base colour, accent and contrast, generate a full set of surface and text colours" h={170}>
    {['Base', 'Accent', 'Contrast'].map((name, i) => <g key={name}>
      <rect className={i === 1 ? 'v-accent' : 'v-card'} x="20" y={22 + i * 44} width="28" height="28" rx="8" style={i === 0 ? { fill: 'var(--rs-fill)' } : undefined} />
      {i === 2 && <path d={`M34 ${22 + i * 44}h6a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8h-6z`} style={{ fill: 'var(--rs-text)' }} />}
      <text className="v-label" x="58" y={41 + i * 44}>{name}</text>
    </g>)}
    <Arrow x1={118} y={80} x2={146} />
    {ramp.map((fill, i) => <rect key={i} x={156 + (i % 3) * 64} y={22 + Math.floor(i / 3) * 44} width="56" height="34" rx="8" style={{ fill, stroke: 'var(--rs-border)', strokeWidth: 1 }} />)}
  </V>;
}

// Calm: less chrome, the content leads.
function Calm() {
  return <V label="A busy screen with borders, icons and colours beside a calm one where content leads" h={170}>
    {[0, 1].map(i => { const x = 30 + i * 170; return <g key={i}>
      <rect className="v-card" x={x} y="14" width="130" height="130" rx="12" />
      {[0, 1, 2, 3].map(r => <g key={r}>
        {!i && <rect className="v-card" x={x + 8} y={26 + r * 28} width="114" height="22" rx="4" />}
        {!i && <circle className={r % 2 ? 'v-accent' : 'v-good'} cx={x + 20} cy={37 + r * 28} r="5" />}
        <rect className={!i && r === 1 ? 'v-accent' : 'v-fill'} x={x + (i ? 14 : 32)} y={34 + r * 28} width={i ? [70, 54, 82, 46][r] : 60} height="6" rx="3" />
        {!i && <rect className="v-good" x={x + 98} y={33 + r * 28} width="16" height="8" rx="4" />}
        {i && <rect className="v-soft" x={x + 96} y={34 + r * 28} width="20" height="6" rx="3" />}
      </g>)}
      <text className="v-label" x={x + 65} y="162" textAnchor="middle">{i ? 'Calm' : 'Busy'}</text>
    </g>; })}
  </V>;
}

// Liquid Glass is a layer of controls floating over content, never part of the content.
function GlassLayers() {
  return <V label="A screen where rows of content scroll underneath, and glass controls, a back button and a tab bar, float on top" h={200}>
    <rect className="v-card" x="120" y="8" width="120" height="186" rx="18" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect className="v-soft" x="132" y={48 + i * 22} width="96" height="16" rx="5" /><rect className="v-fill" x="138" y={53 + i * 22} width={[50, 40, 58, 36, 46, 52][i]} height="6" rx="3" /></g>)}
    <circle cx="142" cy="28" r="11" style={{ fill: 'var(--rs-bg)', opacity: .85, stroke: 'var(--rs-text-3)' }} /><path className="v-line-ink" d="M144 23l-5 5 5 5" />
    <rect x="132" y="160" width="96" height="24" rx="12" style={{ fill: 'var(--rs-bg)', opacity: .85, stroke: 'var(--rs-text-3)' }} />
    {[0, 1, 2, 3].map(i => <circle key={i} className={i ? 'v-ink-3' : 'v-accent'} cx={148 + i * 21} cy="172" r="4" />)}
    <path className="v-line" d="M250 28h20M250 172h20" /><text className="v-label" x="276" y="32">Glass</text><text className="v-small v-ink-3" x="276" y="46">controls float</text>
    <text className="v-label" x="276" y="168">Glass</text><text className="v-small v-ink-3" x="276" y="182">tab bar</text>
    <path className="v-line" d="M110 100H90" /><text className="v-label" x="84" y="96" textAnchor="end">Content</text><text className="v-small v-ink-3" x="84" y="110" textAnchor="end">never glass</text>
  </V>;
}

// Apple's sheet bar: Cancel leading, Done trailing; later steps put Back where Cancel was.
function SheetButtons() {
  const bar = (y: number, left: string, right: string | null, title: string) => <g>
    <rect className="v-card" x="40" y={y} width="280" height="44" rx="12" />
    <text className="v-label" x="58" y={y + 27} style={{ fill: 'var(--rs-chart)' }}>{left}</text>
    <text className="v-strong" x="180" y={y + 27} textAnchor="middle">{title}</text>
    {right && <text className="v-label" x="302" y={y + 27} textAnchor="end" style={{ fill: 'var(--rs-chart)' }}>{right}</text>}
  </g>;
  return <V label="Step one: Cancel on the left, Done on the right. Step two: Back on the left" h={150}>
    {bar(16, 'Cancel', 'Done', 'Transfer')}
    {bar(80, '‹ Back', 'Done', 'Amount')}
    <text className="v-small v-ink-3" x="180" y="144" textAnchor="middle">Never Cancel, Back and Done together</text>
  </V>;
}

// Vercel's evals: a docs index always in AGENTS.md against a skill the agent must choose to load.
function EvalBars() {
  const rows: [string, number, number][] = [['AGENTS.md, always loaded', 100, 100], ['Skill, loaded on demand', 53, 79]];
  return <V label="An always-loaded AGENTS.md index passed 100 percent; an on-demand skill passed 53 to 79 percent" h={140}>
    {rows.map(([name, lo, hi], i) => { const y = 30 + i * 52; return <g key={name}>
      <text className="v-label" x="24" y={y}>{name}</text>
      <rect className="v-soft" x="24" y={y + 8} width="250" height="14" rx="7" />
      <rect className={i ? 'v-fill' : 'v-good'} x="24" y={y + 8} width={2.5 * lo} height="14" rx="7" />
      {hi > lo && <rect className="v-ink-3" x={24 + 2.5 * lo} y={y + 8} width={2.5 * (hi - lo)} height="14" rx="0" style={{ opacity: .35 }} />}
      <text className="v-label" x="336" y={y + 19} textAnchor="end">{lo === hi ? `${lo}%` : `${lo} to ${hi}%`}</text>
    </g>; })}
  </V>;
}

// Geist's colour steps each have a job: backgrounds, borders, strong fills, text.
function StepJobs() {
  const fills = ['var(--rs-bg-subtle)', 'var(--rs-fill)', 'var(--rs-fill-hover)', 'var(--rs-fill-active)', 'var(--rs-border-strong)', 'var(--rs-text-3)', 'var(--rs-text-3)', 'var(--rs-text-2)', 'var(--rs-text-2)', 'var(--rs-text)'];
  const jobs: [number, number, string][] = [[0, 3, 'Backgrounds'], [3, 6, 'Borders'], [6, 8, 'Strong fills'], [8, 10, 'Text']];
  return <V label="Ten colour steps grouped by job: backgrounds, borders, strong fills, text" h={140}>
    {fills.map((fill, i) => <g key={i}><rect x={20 + i * 32} y="30" width="28" height="44" rx="6" style={{ fill, stroke: 'var(--rs-border)', strokeWidth: 1 }} /><text className="v-small v-ink-3" x={34 + i * 32} y="22" textAnchor="middle">{(i + 1) * 100}</text></g>)}
    {jobs.map(([a, b, name]) => <g key={name}><path className="v-line" d={`M${22 + a * 32} 86h${(b - a) * 32 - 6}`} /><text className="v-label" x={20 + a * 32 + ((b - a) * 32 - 4) / 2} y="104" textAnchor="middle">{name}</text></g>)}
  </V>;
}

// Every component guide in the same four parts.
function FourHeadings() {
  const parts = ['When to use', 'Behavior', 'Content', 'Accessibility'];
  return <V label="A component guide with four parts: when to use, behavior, content, accessibility" h={190}>
    <rect className="v-card" x="70" y="10" width="220" height="172" rx="12" />
    <rect className="v-soft" x="84" y="24" width="192" height="40" rx="8" />
    <rect className="v-accent" x="146" y="36" width="68" height="16" rx="8" />
    {parts.map((part, i) => <g key={part}>
      <text className="v-label" x="88" y={86 + i * 26}>{part}</text>
      <rect className="v-soft" x="182" y={80 + i * 26} width={[80, 60, 72, 66][i]} height="6" rx="3" />
    </g>)}
  </V>;
}

// One rule per file: a title, its strength, a wrong and a right example.
function RuleFile() {
  return <V label="A rule file: title, strength, a wrong example and a right example" h={190}>
    <rect className="v-card" x="60" y="10" width="240" height="172" rx="12" />
    <text className="v-strong" x="76" y="36">Never transition: all</text>
    <rect className="v-soft" x="76" y="46" width="52" height="16" rx="8" /><text className="v-small" x="102" y="58" textAnchor="middle">MUST</text>
    <rect className="v-soft" x="76" y="74" width="208" height="42" rx="8" /><Cross x={92} y={95} />
    <rect className="v-fill" x="106" y="90" width="120" height="8" rx="4" />
    <rect className="v-soft" x="76" y="126" width="208" height="42" rx="8" /><Check x={92} y={147} />
    <rect className="v-good" x="106" y="142" width="150" height="8" rx="4" style={{ opacity: .5 }} />
  </V>;
}

// Motion budget by how often people see it.
function FrequencyMotion() {
  const rows: [string, string, number][] = [['Keyboard shortcut', '100s a day', 0], ['Tab switch, list', 'tens a day', .25], ['Tray, menu', 'a few a day', .7], ['Success, first run', 'rarely', 1]];
  return <V label="The more often something happens, the less it should animate" h={170}>
    {rows.map(([name, often, amount], i) => { const y = 24 + i * 36; return <g key={name}>
      <text className="v-label" x="20" y={y + 6}>{name}</text>
      <text className="v-small v-ink-3" x="20" y={y + 20}>{often}</text>
      <rect className="v-soft" x="170" y={y - 4} width="170" height="12" rx="6" />
      {amount > 0 ? <rect className="v-accent" x="170" y={y - 4} width={170 * amount} height="12" rx="6" /> : <text className="v-small v-ink-3" x="178" y={y + 6}>no motion</text>}
    </g>; })}
  </V>;
}

// The done screen: a reference, what happens next, a way to keep a record.
function Receipt() {
  return <V label="A done screen with a check, the amount, a reference number, when it arrives and a share button" h={200}>
    <rect className="v-card" x="100" y="8" width="160" height="186" rx="16" />
    <circle className="v-good" cx="180" cy="40" r="14" /><path d="M173 40l5 5 9-9" style={{ fill: 'none', stroke: 'var(--rs-bg)', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
    <text className="v-strong" x="180" y="78" textAnchor="middle" style={{ fontSize: 16 }}>250.00 ₾</text>
    <text className="v-small v-ink-2" x="180" y="94" textAnchor="middle">to Nino Beridze</text>
    {[['Reference', 'TR-48213'], ['Arrives', 'Today, by 18:00']].map(([k, v], i) => <g key={k}>
      <text className="v-small v-ink-3" x="114" y={120 + i * 20}>{k}</text><text className="v-small" x="246" y={120 + i * 20} textAnchor="end">{v}</text>
    </g>)}
    <rect className="v-soft" x="114" y="156" width="132" height="26" rx="13" /><text className="v-label" x="180" y="173" textAnchor="middle">Share receipt</text>
  </V>;
}

// An error that names the problem and the fix, next to the field.
function ErrorWording() {
  return <V label="Wrong: Invalid input. Right: Enter an amount of 1,500 ₾ or less" h={170}>
    {[0, 1].map(i => { const x = 20 + i * 170; return <g key={i}>
      <text className="v-small v-ink-3" x={x} y="26">Amount</text>
      <rect className="v-card" x={x} y="34" width="150" height="36" rx="8" style={i ? { stroke: 'var(--rs-text)' } : undefined} />
      <text className="v-label" x={x + 12} y="57">2,000 ₾</text>
      <text className="v-small" x={x} y="88" style={{ fill: i ? 'var(--rs-text)' : 'var(--rs-text-3)' }}>{i ? 'Enter 1,500 ₾ or less' : 'Invalid input'}</text>
      {i ? <text className="v-small v-ink-3" x={x} y="102">(your daily limit)</text> : <text className="v-small v-ink-3" x={x} y="102">Oops! Please try again</text>}
      {i ? <Check x={x + 75} y={140} /> : <Cross x={x + 75} y={140} />}
    </g>; })}
  </V>;
}

// A one-time code, all its states: autofill, expiry, resend, lockout.
function CodeStates() {
  const box = (x: number, y: number, digits: number, fill = false) => [0, 1, 2, 3, 4].map(i => <g key={i}><rect className={fill && i < digits ? 'v-soft' : 'v-card'} x={x + i * 26} y={y} width="22" height="28" rx="6" />{i < digits && <text className="v-label" x={x + 11 + i * 26} y={y + 19} textAnchor="middle">{'48213'[i]}</text>}</g>);
  return <V label="A five-digit code filled from the message, valid for 15 minutes, with resend and a wait after too many tries" h={180}>
    {box(20, 26, 5, true)}<text className="v-small v-ink-3" x="20" y="72">From Messages</text>
    {box(196, 26, 0)}<text className="v-small v-ink-3" x="196" y="72">Valid 15 minutes</text>
    <text className="v-label" x="20" y="112" style={{ fill: 'var(--rs-chart)' }}>Didn’t get a code? Send again</text>
    <text className="v-small v-ink-3" x="20" y="130">Resend after 0:45</text>
    <text className="v-label" x="196" y="112">Too many tries</text>
    <text className="v-small v-ink-3" x="196" y="130">Try again in 15 minutes</text>
  </V>;
}

// The same row at a small light size and at a larger, darker one.
function TypeFromForty() {
  return <V label="A row with small pale text beside the same row with larger, darker text" h={150}>
    {[0, 1].map(i => { const x = 20 + i * 170; return <g key={i}>
      <rect className="v-card" x={x} y="20" width="150" height="80" rx="12" />
      <text x={x + 14} y={i ? 52 : 50} style={{ fontSize: i ? 15 : 11, fontWeight: i ? 500 : 400, fill: i ? 'var(--rs-text)' : 'var(--rs-text-3)' }}>Loan installment</text>
      <text x={x + 14} y={i ? 74 : 66} style={{ fontSize: i ? 12.5 : 9, fill: i ? 'var(--rs-text-2)' : 'var(--rs-border-strong)' }}>45.00 ₾ · Due 27 Nov</text>
      <text className="v-label" x={x + 75} y="126" textAnchor="middle">{i ? 'Readable at 40+' : 'Fails older readers'}</text>
    </g>; })}
  </V>;
}

// A protection that turns on at once and off only after a wait.
function Cooldown() {
  return <V label="Turning the block on takes one tap; turning it off waits 48 hours" h={150}>
    <rect className="v-card" x="14" y="30" width="160" height="48" rx="12" />
    <text className="v-label" x="28" y="59">Gambling block</text>
    <rect className="v-good" x="128" y="44" width="34" height="20" rx="10" /><circle cx="152" cy="54" r="8" style={{ fill: 'var(--rs-bg)' }} />
    <text className="v-small v-ink-3" x="14" y="98">On: one tap, now</text>
    <path className="v-line" d="M182 54h18" /><path className="v-line" d="M196 50l4 4-4 4" />
    <rect className="v-card" x="208" y="30" width="134" height="48" rx="12" />
    <circle className="v-line-ink" cx="230" cy="54" r="10" /><path className="v-line-ink" d="M230 48v6l4 3" />
    <text className="v-label" x="248" y="52">Off in 48 h</text><text className="v-small v-ink-3" x="248" y="66">you can cancel</text>
    <text className="v-small v-ink-3" x="208" y="98">Off: only after a wait</text>
  </V>;
}

// A template with grey boxes passes; the real content breaks it, so the part gets fixed.
function RealContent() {
  return <V label="A row with placeholder text fits; the same row with a real long name wraps and shows the bug" h={170}>
    {[0, 1].map(i => { const x = 12 + i * 178; return <g key={i}>
      <rect className="v-card" x={x} y="20" width="158" height={i ? 96 : 60} rx="12" />
      <circle className="v-soft" cx={x + 24} cy="50" r="12" />
      {i ? <>
        <text className="v-small" x={x + 42} y="44">Georgian Water and</text><text className="v-small" x={x + 42} y="58">Power LLC, monthly</text><text className="v-small" x={x + 42} y="72">utility bill payment</text>
        <text className="v-small v-ink-2" x={x + 42} y="96">1,204.37 ₾</text>
      </> : <><rect className="v-fill" x={x + 42} y="42" width="60" height="6" rx="3" /><rect className="v-soft" x={x + 42} y="54" width="40" height="6" rx="3" /></>}
      <text className="v-label" x={x + 79} y="146" textAnchor="middle">{i ? 'Real content' : 'Placeholder'}</text>
    </g>; })}
  </V>;
}

// A project ends; a product keeps an owner, a roadmap and a backlog.
function ProductNotProject() {
  return <V label="A project line that stops at launch, and a product line that keeps going with releases" h={150}>
    <text className="v-label" x="20" y="40">Project</text>
    <path className="v-line-ink" d="M90 36H200" /><circle className="v-ink" cx="200" cy="36" r="4" /><text className="v-small v-ink-3" x="210" y="40">launch, then left alone</text>
    <text className="v-label" x="20" y="100">Product</text>
    <path className="v-good-line" d="M90 96H340" /><path className="v-good-line" d="M334 91l6 5-6 5" />
    {[130, 180, 230, 280].map(x => <circle key={x} className="v-good" cx={x} cy="96" r="4" />)}
    <text className="v-small v-ink-3" x="130" y="120">owner · roadmap · backlog · releases</text>
  </V>;
}

// Fix the shared part, and every screen that uses it gets the fix.
function FixSystem() {
  return <V label="One shared part with lines to four screens; fixing the part fixes all of them" h={170}>
    <rect className="v-card" x="140" y="16" width="80" height="34" rx="17" /><text className="v-label" x="180" y="37" textAnchor="middle">List Row</text>
    {[0, 1, 2, 3].map(i => { const x = 36 + i * 80; return <g key={i}>
      <path className="v-good-line" d={`M180 52 C180 80 ${x + 24} 74 ${x + 24} 100`} style={{ strokeWidth: 1.5 }} />
      <rect className="v-card" x={x} y="100" width="48" height="56" rx="8" />
      <rect className="v-soft" x={x + 6} y="110" width="36" height="6" rx="3" /><rect className="v-good" x={x + 6} y="122" width="36" height="8" rx="4" style={{ opacity: .6 }} /><rect className="v-soft" x={x + 6} y="136" width="28" height="6" rx="3" />
    </g>; })}
  </V>;
}

// Chrome recedes so content leads: quiet navigation, strong content.
function RecedeNav() {
  return <V label="A quiet sidebar in pale grey next to strong content" h={160}>
    <rect className="v-card" x="40" y="14" width="280" height="132" rx="12" />
    <rect className="v-soft" x="41" y="15" width="70" height="130" rx="11" />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} className="v-fill" x="52" y={30 + i * 18} width={[40, 30, 36, 26, 34][i]} height="5" rx="2.5" style={{ opacity: .6 }} />)}
    <rect className="v-ink" x="126" y="30" width="110" height="9" rx="4.5" />
    {[0, 1, 2, 3].map(i => <g key={i}><rect className="v-ink-2" x="126" y={54 + i * 20} width={[170, 140, 160, 120][i]} height="6" rx="3" /></g>)}
    <text className="v-small v-ink-3" x="76" y="160" textAnchor="middle">orients</text><text className="v-small" x="220" y="160" textAnchor="middle">the work</text>
  </V>;
}

// Try a new piece of chrome on every main view before building it.
function StressTest() {
  return <V label="One new header tried on six different screens in light and dark" h={170}>
    {[0, 1, 2, 3, 4, 5].map(i => { const x = 22 + (i % 3) * 110, y = 10 + Math.floor(i / 3) * 78, dark = i % 2 === 1; return <g key={i}>
      <rect x={x} y={y} width="96" height="68" rx="8" style={{ fill: dark ? 'var(--rs-text)' : 'var(--rs-bg)', stroke: 'var(--rs-border-strong)' }} />
      <rect className="v-accent" x={x + 8} y={y + 8} width="80" height="10" rx="5" />
      {[0, 1, 2].map(r => <rect key={r} x={x + 8} y={y + 26 + r * 12} width={[60, 72, 48][(r + i) % 3]} height="5" rx="2.5" style={{ fill: dark ? 'var(--rs-text-2)' : 'var(--rs-fill-active)' }} />)}
    </g>; })}
  </V>;
}

// Quality Wednesdays: one small fix each week, shown to the team.
function WeeklyFix() {
  return <V label="Each Wednesday one small flaw is fixed; the fixes add up over weeks" h={140}>
    {Array.from({ length: 12 }, (_, i) => <g key={i}>
      <rect className={i < 9 ? 'v-good' : 'v-soft'} x={24 + i * 27} y={70 - i * 4} width="20" height={20 + i * 4} rx="4" style={i < 9 ? { opacity: .35 + i * .07 } : undefined} />
      <text className="v-small v-ink-3" x={34 + i * 27} y="112" textAnchor="middle">W</text>
    </g>)}
    <text className="v-small v-ink-3" x="24" y="132">One under-an-hour fix per person, every week</text>
  </V>;
}

// A token name read left to right: foundation, property, modifier.
function TokenName() {
  const parts = [['color', 'foundation'], ['icon', 'property'], ['success', 'modifier']];
  return <V label="The token name color.icon.success split into foundation, property and modifier" h={140}>
    {parts.map(([name, role], i) => { const x = 40 + i * 100; return <g key={name}>
      <rect className={i === 2 ? 'v-card' : 'v-soft'} x={x} y="34" width="84" height="36" rx="8" />
      <text className="v-strong" x={x + 42} y="57" textAnchor="middle">{name}</text>
      {i < 2 && <text className="v-strong v-ink-3" x={x + 92} y="57" textAnchor="middle">.</text>}
      <text className="v-small v-ink-3" x={x + 42} y="90" textAnchor="middle">{role}</text>
    </g>; })}
    <text className="v-small v-ink-3" x="180" y="124" textAnchor="middle">pick by meaning, never because the colour looks right</text>
  </V>;
}

// Done means every box ticked: spec, code, tests, accessibility, docs, design kit.
function DoneChecklist() {
  const items = ['Design spec', 'Code', 'Tests', 'Accessibility', 'Docs', 'Design kit'];
  return <V label="A definition of done: design spec, code, tests, accessibility, docs and design kit all ticked" h={180}>
    <rect className="v-card" x="90" y="10" width="180" height="162" rx="12" />
    {items.map((item, i) => <g key={item}>
      <rect className="v-good" x="108" y={26 + i * 24} width="14" height="14" rx="4" />
      <path d={`M111 ${33 + i * 24}l3 3 5-5`} style={{ fill: 'none', stroke: 'var(--rs-bg)', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
      <text className="v-label" x="132" y={37 + i * 24}>{item}</text>
    </g>)}
  </V>;
}

// A decision record: what, why, what it costs, what was rejected, what replaced it.
function DecisionRecord() {
  const rows = [['Status', 'Decided · 27 Nov'], ['Context', 'why it came up'], ['Decision', 'what we do'], ['Consequences', 'what it costs'], ['Rejected', 'and why not'], ['Replaced by', '→ the next record']];
  return <V label="A decision record with status, context, decision, consequences, rejected options and what replaced it" h={190}>
    <rect className="v-card" x="60" y="10" width="240" height="172" rx="12" />
    {rows.map(([k, v], i) => <g key={k}>
      <text className="v-small v-ink-3" x="76" y={36 + i * 26}>{k}</text>
      <text className="v-label" x="164" y={36 + i * 26} style={i === 5 ? { fill: 'var(--rs-chart)' } : undefined}>{v}</text>
    </g>)}
  </V>;
}

// A lint message that points back to the rule and says what to use.
function LintMessage() {
  return <V label="A lint error on a raw colour that names the token to use and links the rule" h={150}>
    <rect className="v-card" x="20" y="16" width="320" height="118" rx="10" />
    <text className="v-small v-ink-3" x="36" y="40" style={{ fontFamily: 'ui-monospace, monospace' }}>row.css:14</text>
    <text className="v-small" x="36" y="60" style={{ fontFamily: 'ui-monospace, monospace' }}>color: #0F66AC;</text>
    <path className="v-line-ink" d="M36 66h86" style={{ strokeDasharray: '2 2' }} />
    <text className="v-label" x="36" y="92">Use a colour role, not a raw colour.</text>
    <text className="v-small v-ink-2" x="36" y="108">Try --credo-color-accent-text</text>
    <text className="v-small" x="36" y="122" style={{ fill: 'var(--rs-chart)' }}>Rule: Colour › Blue means tappable</text>
  </V>;
}

// One small index file points agents to small topic files.
function IndexFiles() {
  const files = ['tokens.md', 'components.md', 'content.md', 'accessibility.md'];
  return <V label="An index file with links to four small topic files: tokens, components, content, accessibility" h={170}>
    <rect className="v-card" x="24" y="44" width="96" height="80" rx="8" />
    <text className="v-label" x="36" y="64">llms.txt</text>
    {[0, 1, 2, 3].map(i => <rect key={i} className="v-soft" x="36" y={74 + i * 11} width={[60, 70, 54, 66][i]} height="5" rx="2.5" />)}
    {files.map((file, i) => { const y = 14 + i * 38; return <g key={file}>
      <path className="v-line" d={`M122 84 C160 84 160 ${y + 15} 196 ${y + 15}`} />
      <rect className="v-card" x="198" y={y} width="140" height="30" rx="8" />
      <text className="v-label" x="212" y={y + 19}>{file}</text>
    </g>; })}
  </V>;
}

// Each part lists what it is built from and where it is used, so a change knows what to retest.
function Lineage() {
  return <V label="Review Summary is built from Amount Display and Receipt Rows and used in three flows" h={170}>
    {['Amount Display', 'Receipt Rows'].map((name, i) => <g key={name}><rect className="v-soft" x="16" y={40 + i * 50} width="104" height="30" rx="8" /><text className="v-label" x="68" y={59 + i * 50} textAnchor="middle">{name}</text><path className="v-line" d={`M122 ${55 + i * 50} C140 ${55 + i * 50} 136 80 150 80`} /></g>)}
    <rect className="v-card" x="152" y="62" width="96" height="36" rx="10" /><text className="v-strong" x="200" y="84" textAnchor="middle">Review</text>
    {['China transfer', 'Auto lombard', 'Automatic orders'].map((name, i) => <g key={name}><path className="v-line" d={`M250 80 C262 80 256 ${36 + i * 44} 266 ${36 + i * 44}`} /><rect className="v-card" x="268" y={22 + i * 44} width="88" height="28" rx="8" /><text className="v-small" x="312" y={40 + i * 44} textAnchor="middle">{name}</text></g>)}
    <text className="v-small v-ink-3" x="68" y="152" textAnchor="middle">built from</text><text className="v-small v-ink-3" x="312" y="162" textAnchor="middle">used in</text>
  </V>;
}

// The path for new work: check the system first, then talk, then decide whether it belongs in the system.
function GovernanceFlow() {
  const steps = ['Check', 'Talk', 'Decide fit', 'Prototype', 'Review', 'Build', 'Test', 'Document', 'Release'];
  return <V label="Nine steps: check the system, talk, decide one-off or system, prototype, review, build, test, document, release" h={170}>
    {steps.map((step, i) => { const col = i % 3, row = Math.floor(i / 3); const x = 16 + col * 116, y = 14 + row * 50; return <g key={step}>
      <rect className={i === 2 ? 'v-card' : 'v-soft'} x={x} y={y} width="100" height="32" rx="16" style={i === 2 ? { stroke: 'var(--rs-text-2)' } : undefined} />
      <text className="v-small" x={x + 50} y={y + 20} textAnchor="middle" style={{ fontWeight: 500 }}>{i + 1}. {step}</text>
    </g>; })}
    <text className="v-small v-ink-3" x="180" y="164" textAnchor="middle">3: one-off, or part of the system? · most of it is step 2</text>
  </V>;
}

// Refraction bends what is behind the glass; over dense text that costs reading.
function NoRefraction() {
  return <V label="Rows of text behind a lens that bends them, beside the same rows behind plain frosted glass" h={160}>
    {[0, 1].map(i => { const x = 20 + i * 170; return <g key={i}>
      <rect className="v-card" x={x} y="14" width="150" height="110" rx="12" />
      {[0, 1, 2, 3, 4, 5].map(r => <rect key={r} className="v-fill" x={x + 12} y={26 + r * 15} width={[110, 90, 120, 80, 104, 96][r]} height="5" rx="2.5" />)}
      <rect x={x + 20} y="52" width="110" height="40" rx="20" style={{ fill: 'var(--rs-bg)', opacity: i ? .72 : .4, stroke: 'var(--rs-border-strong)' }} />
      {!i && [0, 1].map(r => <path key={r} className="v-line-ink" d={`M${x + 34} ${64 + r * 14} q40 ${r ? 8 : -8} 82 0`} style={{ strokeWidth: 4, opacity: .55 }} />)}
      <text className="v-label" x={x + 75} y="146" textAnchor="middle">{i ? 'Frosted: text stays still' : 'Refraction: text bends'}</text>
    </g>; })}
  </V>;
}

// The tone dial: wit in marketing, none where money moves.
function ToneDial() {
  const rows: [string, number][] = [['Social, marketing', .9], ['Emails', .55], ['In the app', .15], ['Errors, money', 0]];
  return <V label="Playfulness high in marketing, low in the app, none in errors and payments" h={160}>
    <text className="v-small v-ink-3" x="170" y="18">plain</text><text className="v-small v-ink-3" x="340" y="18" textAnchor="end">playful</text>
    {rows.map(([name, amount], i) => { const y = 40 + i * 30; return <g key={name}>
      <text className="v-label" x="20" y={y + 5}>{name}</text>
      <path className="v-line" d={`M170 ${y}H340`} />
      <circle className={amount ? 'v-ink-2' : 'v-good'} cx={170 + amount * 170} cy={y} r="7" />
    </g>; })}
  </V>;
}

// Accessibility decided while designing: numbered annotations for headings and focus order.
function A11yAnnotations() {
  return <V label="A screen annotated with heading levels and a numbered focus order" h={190}>
    <rect className="v-card" x="110" y="10" width="140" height="172" rx="14" />
    <rect className="v-fill" x="124" y="28" width="70" height="8" rx="4" /><rect className="v-card" x="124" y="52" width="112" height="28" rx="8" /><rect className="v-card" x="124" y="88" width="112" height="28" rx="8" /><rect className="v-accent" x="124" y="146" width="112" height="24" rx="12" />
    {([['H1', 112, 32], ['1', 248, 66], ['2', 248, 102], ['3', 248, 158]] as const).map(([t, x, y]) => <g key={t}><circle className="v-accent" cx={x} cy={y} r="10" /><text className="v-small" x={x} y={y + 3.5} textAnchor="middle" style={{ fill: 'var(--rs-bg)', fontWeight: 600 }}>{t}</text></g>)}
    <text className="v-small v-ink-3" x="290" y="110">focus order</text>
  </V>;
}

// A disabled button leaves people guessing; a live one can point to what is missing.
function DisabledVsLive() {
  return <V label="A grey disabled Continue button beside a live one that, when pressed, points to the unticked box" h={170}>
    {[0, 1].map(i => { const x = 20 + i * 170; return <g key={i}>
      <rect className="v-card" x={x} y="14" width="150" height="120" rx="12" />
      <rect className="v-card" x={x + 14} y="30" width="14" height="14" rx="3" style={i ? { stroke: 'var(--rs-text)', strokeWidth: 1.5 } : undefined} />
      <rect className="v-fill" x={x + 36} y="34" width="90" height="6" rx="3" />
      {i === 1 && <text className="v-small" x={x + 14} y="62">Tick to agree to the terms</text>}
      <rect className={i ? 'v-accent' : 'v-soft'} x={x + 14} y="96" width="122" height="26" rx="13" />
      <text className="v-label" x={x + 75} y="113" textAnchor="middle" style={{ fill: i ? 'var(--rs-bg)' : 'var(--rs-text-3)' }}>Continue</text>
      <text className="v-label" x={x + 75} y="156" textAnchor="middle">{i ? 'Live, explains' : 'Disabled, silent'}</text>
    </g>; })}
  </V>;
}

// Airbnb's button: a prop for every request, from 1 KB to 33 KB, until teams forked it.
function PropBloat() {
  return <V label="A button component growing from 1 kilobyte with a few props to 33 kilobytes with more than 30" h={160}>
    <rect className="v-good" x="24" y="96" width="14" height="20" rx="3" style={{ opacity: .7 }} />
    <text className="v-label" x="31" y="136" textAnchor="middle">1 KB</text><text className="v-small v-ink-3" x="31" y="150" textAnchor="middle">a few props</text>
    <rect className="v-fill" x="250" y="16" width="80" height="100" rx="6" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} className="v-soft" x={256 + (i % 5) * 14} y={22 + Math.floor(i / 5) * 15} width="10" height="9" rx="2" style={{ fill: 'var(--rs-bg)' }} />)}
    <text className="v-label" x="290" y="136" textAnchor="middle">33 KB</text><text className="v-small v-ink-3" x="290" y="150" textAnchor="middle">30+ props, then forks</text>
    <path className="v-dashed" d="M44 106 C120 104 180 70 244 60" />
  </V>;
}

// Spotify's Encore: one shared foundation, platform layers, and local systems on top.
function FamilyLayers() {
  return <V label="A foundation of tokens at the bottom, web and mobile layers above it, local systems on top" h={170}>
    <rect className="v-soft" x="40" y="118" width="280" height="34" rx="8" /><text className="v-label" x="180" y="140" textAnchor="middle">Foundation: tokens, type, colour</text>
    <rect className="v-card" x="40" y="74" width="136" height="34" rx="8" /><text className="v-label" x="108" y="96" textAnchor="middle">Web</text>
    <rect className="v-card" x="184" y="74" width="136" height="34" rx="8" /><text className="v-label" x="252" y="96" textAnchor="middle">Mobile</text>
    {[0, 1, 2, 3].map(i => <g key={i}><rect className="v-card" x={40 + i * 72} y="22" width="64" height="40" rx="8" style={{ strokeDasharray: '4 3' }} /><text className="v-small v-ink-3" x={72 + i * 72} y="46" textAnchor="middle">local</text></g>)}
  </V>;
}

// Stripe: any two steps five apart are readable as small text; four apart for icons and large text.
function LevelDistance() {
  const steps = ['var(--rs-bg)', 'var(--rs-fill)', 'var(--rs-fill-hover)', 'var(--rs-fill-active)', 'var(--rs-border-strong)', 'var(--rs-text-3)', 'var(--rs-text-3)', 'var(--rs-text-2)', 'var(--rs-text-2)', 'var(--rs-text)'];
  return <V label="Ten steps of one colour; any two five steps apart pass for small text, four apart for icons" h={160}>
    {steps.map((fill, i) => <g key={i}><rect x={20 + i * 32} y="44" width="28" height="36" rx="6" style={{ fill, stroke: 'var(--rs-border)', strokeWidth: 1 }} /><text className="v-small v-ink-3" x={34 + i * 32} y="96" textAnchor="middle">{i + 1}</text></g>)}
    <path className="v-good-line" d="M34 38V28H194V38" /><text className="v-label" x="114" y="22" textAnchor="middle">5 apart: small text</text>
    <path className="v-line-ink" d="M98 108V118H226V108" /><text className="v-label" x="162" y="134" textAnchor="middle">4 apart: icons, large text</text>
  </V>;
}

// Spotify: keep the brand colour vivid and change the text on it instead.
function TextOnBrand() {
  return <V label="White text on a bright brand green is hard to read; black text on the same green reads at 10.9 to 1" h={150}>
    {[0, 1].map(i => { const x = 30 + i * 160; return <g key={i}>
      <rect x={x} y="24" width="140" height="56" rx="28" style={{ fill: 'var(--v-bright)' }} />
      <text className="v-strong" x={x + 70} y="57" textAnchor="middle" style={{ fill: i ? 'var(--v-on-bright)' : 'var(--v-off-bright)', fontSize: 15 }}>Play</text>
      <text className="v-label" x={x + 70} y="106" textAnchor="middle">{i ? 'Dark text: 10.9 : 1' : 'White text: too weak'}</text>
      {i ? <Check x={x + 70} y={128} /> : <Cross x={x + 70} y={128} />}
    </g>; })}
  </V>;
}

// Airbnb: about 30 percent of people use a non-default text size.
function ThirtyPercent() {
  return <V label="Ten people; three of them use a larger text size" h={140}>
    {Array.from({ length: 10 }, (_, i) => { const x = 30 + i * 31, big = i < 3; return <g key={i}>
      <circle className={big ? 'v-accent' : 'v-fill'} cx={x + 10} cy="44" r="8" />
      <path className={big ? 'v-accent' : 'v-fill'} d={`M${x} 74a10 10 0 0 1 20 0z`} />
      <text x={x + 10} y="98" textAnchor="middle" style={{ fontSize: big ? 15 : 10, fontWeight: 500, fill: big ? 'var(--rs-text)' : 'var(--rs-text-3)' }}>Aa</text>
    </g>; })}
    <text className="v-small v-ink-3" x="180" y="128" textAnchor="middle">about 3 in 10 changed their text size</text>
  </V>;
}

// Stripe: decide a screen's state in order: loading, then error, then empty, then content.
function StateOrder() {
  const states = [['Loading', 'spin'], ['Error', 'err'], ['Empty', 'empty'], ['Content', 'rows']];
  return <V label="Four states checked in order: loading, error, empty, content" h={150}>
    {states.map(([name, kind], i) => { const x = 14 + i * 88; return <g key={name}>
      <rect className="v-card" x={x} y="24" width="72" height="84" rx="10" />
      {kind === 'spin' && <path className="v-line-ink" d={`M${x + 36} 54a12 12 0 1 1-12 12`} />}
      {kind === 'err' && <><circle className="v-line-ink" cx={x + 36} cy="58" r="11" /><path className="v-line-ink" d={`M${x + 36} 52v7m0 5v.5`} /><rect className="v-accent" x={x + 16} y="84" width="40" height="12" rx="6" /></>}
      {kind === 'empty' && <><rect className="v-dashed" x={x + 22} y="44" width="28" height="24" rx="5" /><rect className="v-accent" x={x + 16} y="84" width="40" height="12" rx="6" /></>}
      {kind === 'rows' && [0, 1, 2, 3].map(r => <rect key={r} className="v-fill" x={x + 10} y={38 + r * 16} width={[50, 40, 46, 34][r]} height="7" rx="3.5" />)}
      <text className="v-label" x={x + 36} y="128" textAnchor="middle">{i + 1}. {name}</text>
      {i < 3 && <Arrow x1={x + 74} y={66} x2={x + 86} />}
    </g>; })}
  </V>;
}

// Stripe: walk the essential journeys every quarter and score them.
function WalkTheStore() {
  const journeys = ['Sign up', 'Send money', 'Pay a bill', 'Open a card', 'Get a loan'];
  const scores = [[3, 3, 4, 4], [2, 3, 3, 4], [1, 2, 3, 3], [2, 2, 2, 3], [1, 1, 2, 3]];
  return <V label="Five essential journeys scored each quarter from 1 to 4; scores rise over the year" h={180}>
    {['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => <text key={q} className="v-small v-ink-3" x={176 + i * 40} y="20" textAnchor="middle">{q}</text>)}
    {journeys.map((name, r) => <g key={name}>
      <text className="v-label" x="24" y={44 + r * 28}>{name}</text>
      {scores[r].map((score, c) => <g key={c}>
        <rect className="v-soft" x={160 + c * 40} y={32 + r * 28} width="32" height="16" rx="4" />
        <rect className={score === 4 ? 'v-good' : 'v-ink-3'} x={160 + c * 40} y={32 + r * 28} width={8 * score} height="16" rx="4" style={score === 4 ? undefined : { opacity: .25 + score * .12 }} />
      </g>)}
    </g>)}
  </V>;
}

// Airbnb: design files skip the hard cases, so engineers guess. Draw them.
function HardCases() {
  const cases = ['0 items', '1 item', '10 items', 'Long text', 'Error', 'Pressed', 'Dark', 'Max lines'];
  return <V label="Eight hard cases a design should show: none, one and many items, long text, error, pressed, dark, line limits" h={170}>
    {cases.map((name, i) => { const x = 16 + (i % 4) * 84, y = 12 + Math.floor(i / 4) * 78; const dark = name === 'Dark'; return <g key={name}>
      <rect x={x} y={y} width="72" height="54" rx="8" style={{ fill: dark ? 'var(--rs-text)' : 'var(--rs-bg)', stroke: name === 'Error' ? 'var(--rs-text)' : 'var(--rs-border-strong)', strokeDasharray: name === '0 items' ? '4 3' : undefined }} />
      {name === '1 item' && <rect className="v-fill" x={x + 8} y={y + 10} width="50" height="7" rx="3.5" />}
      {name === '10 items' && Array.from({ length: 5 }, (_, k) => <rect key={k} className="v-fill" x={x + 8} y={y + 7 + k * 9} width="54" height="5" rx="2.5" />)}
      {name === 'Long text' && [0, 1, 2].map(k => <rect key={k} className="v-fill" x={x + 8} y={y + 10 + k * 10} width={k === 2 ? 30 : 56} height="6" rx="3" />)}
      {name === 'Error' && <><rect className="v-fill" x={x + 8} y={y + 10} width="50" height="7" rx="3.5" /><rect className="v-ink-2" x={x + 8} y={y + 26} width="40" height="5" rx="2.5" /></>}
      {name === 'Pressed' && <rect className="v-fill" x={x + 8} y={y + 16} width="56" height="22" rx="11" style={{ transform: `scale(.96)`, transformOrigin: `${x + 36}px ${y + 27}px` }} />}
      {dark && [0, 1].map(k => <rect key={k} x={x + 8} y={y + 12 + k * 12} width={k ? 34 : 50} height="6" rx="3" style={{ fill: 'var(--rs-text-2)' }} />)}
      {name === 'Max lines' && <><rect className="v-fill" x={x + 8} y={y + 10} width="56" height="6" rx="3" /><rect className="v-fill" x={x + 8} y={y + 22} width="40" height="6" rx="3" /><text className="v-small v-ink-3" x={x + 50} y={y + 28}>…</text></>}
      <text className="v-small v-ink-2" x={x + 36} y={y + 68} textAnchor="middle">{name}</text>
    </g>; })}
  </V>;
}

const VISUALS: Record<string, ComponentType> = {
  'atomic-design/five-stages-overview': AtomicStages, 'atomic-design/pages-test-with-real-content': RealContent,
  'atomic-design/interface-inventory-steps': Inventory, 'atomic-design/product-not-project': ProductNotProject,
  'atomic-design/fix-at-system-level': FixSystem, 'atomic-design/lineage-contains-and-used-in': Lineage,
  'atomic-design/governance-process-flow': GovernanceFlow,
  'apple-hig/hit-targets-44': HitTarget, 'apple-hig/contrast-minimums': Contrast, 'apple-hig/text-enlarge-200': DynamicType,
  'apple-hig/glass-is-the-control-layer': GlassLayers, 'apple-hig/sheet-button-placement': SheetButtons,
  'vercel/animate-rarely-used-things': FrequencyMotion, 'vercel/color-steps-have-jobs': StepJobs,
  'vercel/best-practices-four-headings': FourHeadings, 'vercel/agents-md-passive-context': EvalBars, 'vercel/rule-files-impact-examples': RuleFile,
  'linear/calm-recede-navigation': RecedeNav, 'linear/calm-structure-felt': Calm, 'linear/colour-three-inputs': ThemeFromThree,
  'linear/process-stress-tests': StressTest, 'linear/quality-wednesdays': WeeklyFix, 'linear/glass-no-refraction': NoRefraction,
  'fintech/wise-full-calculation-upfront': FeeBreakdown, 'fintech/govuk-confirmation-record': Receipt, 'fintech/govuk-one-thing-per-page': OneThingPerPage,
  'fintech/govuk-error-wording': ErrorWording, 'fintech/govuk-security-code': CodeStates, 'fintech/monzo-tone-dial': ToneDial,
  'fintech/nng-type-from-forty': TypeFromForty, 'fintech/monzo-gambling-block': Cooldown,
  'big-product-teams/airbnb-button-prop-bloat': PropBloat, 'big-product-teams/spotify-family-of-systems': FamilyLayers,
  'big-product-teams/stripe-level-distance-rule': LevelDistance, 'big-product-teams/spotify-better-in-black': TextOnBrand,
  'big-product-teams/airbnb-dynamic-type': ThirtyPercent, 'big-product-teams/stripe-empty-error-order': StateOrder,
  'big-product-teams/stripe-walk-the-store': WalkTheStore, 'big-product-teams/airbnb-lona-missing-states': HardCases, 'theme/easier-than-rebuilding': PropBloat,
  'mature-systems/polaris-lifecycle-stages': Lifecycle, 'mature-systems/primer-token-tiers': TokenTiers, 'mature-systems/atlassian-token-naming': TokenName,
  'mature-systems/carbon-definition-of-done': DoneChecklist, 'mature-systems/primer-adr-template': DecisionRecord,
  'theme/checkable-rules': AgentLoop, 'theme/system-is-a-product': Lifecycle, 'theme/tokens-by-job': TokenTiers, 'theme/real-content': RealContent,
  'theme/calm-by-subtraction': Calm, 'theme/motion-by-frequency': FrequencyMotion, 'theme/money-trust': FeeBreakdown, 'theme/plain-kind-words': ErrorWording,
  'theme/accessibility-while-designing': HitTarget, 'theme/sources-disagree': DisabledVsLive,
  'mature-systems/atlassian-eslint': LintMessage, 'mature-systems/atlassian-llms-txt': IndexFiles, 'mature-systems/primer-designer-checklist': A11yAnnotations
};
export const visualFor = (key: string) => VISUALS[key] ?? null;
