import type { Metadata } from 'next';
import { PageHead } from '@/site/PageHead';
import { Icon, iconNames } from '@/system';

export const metadata: Metadata = { title: 'Icons' };

const sizes = [
  { name: 'content', px: 24, use: 'Free-standing icons, list slots, empty states' },
  { name: 'inline', px: 20, use: 'Inside buttons, inputs and bars' },
  { name: 'badge', px: 16, use: 'Large badges and status pills' },
  { name: 'small', px: 12, use: 'Small badges, card stars' },
];
const samples = ['transfer', 'card', 'lock'] as const;

export default function IconsPage() {
  return (
    <>
      <PageHead title="Icons">MyCredo’s custom filled set, used by name: <code>{'<Icon name="close" />'}</code></PageHead>
      <h2>Sizes</h2>
      <div className="isz">
        {sizes.map(size => (
          <div key={size.name} className="card">
            <div className="ic">{samples.map(name => <Icon key={name} name={name} size={size.px} />)}</div>
            <b>{size.name} · {size.px}px</b>
            <span>{size.use}</span>
          </div>
        ))}
      </div>
      <h2>Library <span className="n">{iconNames.length} in code</span></h2>
      <p className="lead">Click to copy a name. The remaining Figma icons are listed in the changelog.</p>
      <div className="icons">
        {iconNames.map(name => <button key={name} data-copy={name}><Icon name={name} size={24} />{name}</button>)}
      </div>
    </>
  );
}
