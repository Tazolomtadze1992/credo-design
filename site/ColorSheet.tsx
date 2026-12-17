import { colors, surface, type ColorToken } from '@/content';
import { contrast, inkOn } from './contrast';

const ramps = [
  ['Primary', 'primary', 'Brand orange'],
  ['Secondary', 'secondary', 'Brand blue: links, selection'],
  ['Positive', 'positive', 'Success, income'],
  ['Informative', 'informative', 'Info'],
  ['Notice', 'notice', 'Warnings'],
  ['Negative', 'negative', 'Errors, destructive'],
  ['Gray', 'gray', 'Neutrals'],
  ['Alpha', 'alpha', 'Overlays'],
];
const step = (token: ColorToken) => token.name.split('-').pop();
const surfaces = colors.filter(token => /^(bg-|white|black)/.test(token.name));
const primitives = colors.filter(token => token.name.startsWith('p-'));
const primitiveFamilies = [...new Set(primitives.map(token => token.name.split('-')[1]))];

function Strip({ tokens, height }: { tokens: ColorToken[]; height?: number }) {
  return (
    <div className="strip" style={height ? { height } : undefined}>
      {tokens.map(token => {
        return (
          <button key={token.name} data-copy={`var(--${token.name})`} style={{ background: `var(--${token.name})`, color: inkOn(token.value) }}>
            <span>{token.value}</span>
            <b>{step(token)}</b>
          </button>
        );
      })}
    </div>
  );
}

export function ColorSheet() {
  return (
    <>
      <h2>Ramps</h2>
      {ramps.map(([title, family, note]) => {
        const tokens = colors.filter(token => token.name.startsWith(`${family}-`));
        const readable = tokens.find(token => contrast(token.value, surface) >= 4.5);
        return (
          <div key={family} className="ramp">
            <div className="rh">
              <b>{title}</b>
              <em>{note}</em>
              <span className="safe">{readable ? `Text on surface from ${step(readable)}` : 'Not for text on surface'}</span>
            </div>
            <Strip tokens={tokens} />
          </div>
        );
      })}

      <h2>Surface roles</h2>
      <div className="rolegrid">
        {surfaces.map(token => (
          <button key={token.name} className="role" data-copy={`var(--${token.name})`}>
            <div className="sq">
              <i style={{ background: `var(--${token.name})`, color: inkOn(token.value) }}>{token.value}</i>
            </div>
            <div className="t"><b>{token.name}</b><span>{token.usage}</span></div>
          </button>
        ))}
      </div>

      <h2>Primitives <span className="n">{primitives.length} in Figma</span></h2>
      <p className="lead">Credo’s raw colours. Names and values match the Figma variables. 04 to 96 are see-through steps. Build with ramps and roles.</p>
      {primitiveFamilies.map(family => (
        <div key={family} className="ramp">
          <div className="rh"><b>{family === 'redtransparent' ? 'Red transparent' : family[0].toUpperCase() + family.slice(1)}</b></div>
          <Strip tokens={primitives.filter(token => token.name.split('-')[1] === family)} height={56} />
        </div>
      ))}
    </>
  );
}
