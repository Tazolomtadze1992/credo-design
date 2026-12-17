import { Icon, QuickAction, TextLink } from '@/system';
import { cx } from '@/system/lib/cx';
import { SectionTitle } from './SectionTitle';

type Person = { name: string; sub?: string; photo: string; look: string; badge?: 'star' | 'layers' | 'credo' };

const people: Person[] = [
  { name: 'დავით სარაჯი...', photo: 'photo-davit.png', look: 'davit', badge: 'star' },
  { name: 'სახლი', sub: '#2, ვაჟა ფშ...', photo: 'photo-home-interior.png', look: 'home', badge: 'layers' },
  { name: 'მამა', sub: '595 14 21 42', photo: 'photo-father.png', look: 'father', badge: 'credo' },
  { name: 'ანასტასია დოლიძე', photo: 'photo-anastasia.png', look: 'anastasia' },
  { name: 'Office', sub: '#8, Konstit...', photo: 'logo-telasi.png', look: 'office' },
  { name: 'Diana', sub: '595 14 21 42', photo: 'photo-diana.png', look: 'diana' },
];

function PersonBadge({ kind }: { kind: NonNullable<Person['badge']> }) {
  return (
    <span className={`pt-person__badge is-${kind}`} aria-hidden="true">
      {kind === 'star' ? <Icon name="star" size={9} /> : <img src={`/prototypes/${kind === 'credo' ? 'logo-credo-badge.png' : 'badge-layers-24.svg'}`} alt="" />}
    </span>
  );
}

/** Saved people and places to pay again. */
export function People() {
  return (
    <section className="pt-card pt-people">
      <SectionTitle action={<TextLink size="small">ყველა</TextLink>}>შაბლონები</SectionTitle>
      <div className="pt-people__row">
        <QuickAction kind="add" size={64} label="შაბლონის დამატება" />
        {people.map(person => (
          <div key={person.name} className={cx('pt-person', `is-${person.look}`)}>
            <QuickAction kind="person" size={64} label={person.name} detail={person.sub} photo={`/prototypes/${person.photo}`} />
            {person.badge ? <PersonBadge kind={person.badge} /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
